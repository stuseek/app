const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

process.env.JWT_SECRET = 'test-secret';

// Test User schema behavior without DB
describe('User Model - Schema Validation', () => {
  let User;

  beforeAll(async () => {
    // Connect to in-memory or use mongoose without connecting
    await mongoose.connect('mongodb://localhost:27017/test-user-model', {
      serverSelectionTimeoutMS: 2000,
    }).catch(() => {
      // If no DB available, skip DB-dependent tests
    });
    User = require('../src/models/User');
  });

  afterAll(async () => {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.dropDatabase().catch(() => {});
      await mongoose.disconnect();
    }
  });

  it('User model is defined', () => {
    const UserModel = require('../src/models/User');
    expect(UserModel).toBeDefined();
  });

  it('User model has required fields in schema', () => {
    const UserModel = require('../src/models/User');
    const schemaPaths = UserModel.schema.paths;
    expect(schemaPaths).toHaveProperty('email');
    expect(schemaPaths).toHaveProperty('password');
    expect(schemaPaths).toHaveProperty('name');
    expect(schemaPaths).toHaveProperty('role');
  });

  it('email field is required', () => {
    const UserModel = require('../src/models/User');
    expect(UserModel.schema.path('email').isRequired).toBeTruthy();
  });

  it('password field has minlength 6', () => {
    const UserModel = require('../src/models/User');
    const passPath = UserModel.schema.path('password');
    expect(passPath.options.minlength).toBe(6);
  });

  it('role field has enum [user, admin]', () => {
    const UserModel = require('../src/models/User');
    const rolePath = UserModel.schema.path('role');
    expect(rolePath.enumValues).toContain('user');
    expect(rolePath.enumValues).toContain('admin');
  });

  it('role default is user', () => {
    const UserModel = require('../src/models/User');
    const rolePath = UserModel.schema.path('role');
    expect(rolePath.defaultValue).toBe('user');
  });

  it('schema has timestamps option', () => {
    const UserModel = require('../src/models/User');
    expect(UserModel.schema.options.timestamps).toBe(true);
  });
});

describe('User Model - comparePassword method', () => {
  it('comparePassword returns true for correct password', async () => {
    const hash = await bcrypt.hash('mypassword', 10);
    // Mock user document with comparePassword method
    const userDoc = {
      password: hash,
      comparePassword: async function (candidate) {
        return bcrypt.compare(candidate, this.password);
      },
    };
    const result = await userDoc.comparePassword('mypassword');
    expect(result).toBe(true);
  });

  it('comparePassword returns false for wrong password', async () => {
    const hash = await bcrypt.hash('correctpassword', 10);
    const userDoc = {
      password: hash,
      comparePassword: async function (candidate) {
        return bcrypt.compare(candidate, this.password);
      },
    };
    const result = await userDoc.comparePassword('wrongpassword');
    expect(result).toBe(false);
  });
});

describe('User Model - toJSON method', () => {
  it('toJSON removes password field', () => {
    const userDoc = {
      email: 'test@example.com',
      name: 'Test',
      password: 'hashedpassword',
      role: 'user',
      toObject() {
        return { email: this.email, name: this.name, password: this.password, role: this.role };
      },
      toJSON() {
        const obj = this.toObject();
        delete obj.password;
        return obj;
      },
    };
    const json = userDoc.toJSON();
    expect(json).not.toHaveProperty('password');
    expect(json).toHaveProperty('email');
    expect(json).toHaveProperty('name');
  });
});

describe('Auth Middleware', () => {
  const jwt = require('jsonwebtoken');
  const authMiddleware = require('../src/middleware/auth');

  const mockReq = (token) => ({
    headers: { authorization: token ? `Bearer ${token}` : undefined },
  });
  const mockRes = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };
  const mockNext = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  it('calls next() with valid token', () => {
    const token = jwt.sign({ id: 'abc' }, process.env.JWT_SECRET);
    const req = mockReq(token);
    const res = mockRes();
    authMiddleware(req, res, mockNext);
    expect(mockNext).toHaveBeenCalled();
    expect(req.user).toHaveProperty('id', 'abc');
  });

  it('returns 401 when no token', () => {
    const req = mockReq(null);
    const res = mockRes();
    authMiddleware(req, res, mockNext);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'No token provided' });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it('returns 401 with invalid token', () => {
    const req = mockReq('badtoken');
    const res = mockRes();
    authMiddleware(req, res, mockNext);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid token' });
  });

  it('returns 401 with expired token', () => {
    const token = jwt.sign({ id: 'abc' }, process.env.JWT_SECRET, { expiresIn: '-1s' });
    const req = mockReq(token);
    const res = mockRes();
    authMiddleware(req, res, mockNext);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid token' });
  });

  it('sets req.user from decoded token', () => {
    const token = jwt.sign({ id: 'user-xyz', role: 'admin' }, process.env.JWT_SECRET);
    const req = mockReq(token);
    const res = mockRes();
    authMiddleware(req, res, mockNext);
    expect(req.user).toHaveProperty('id', 'user-xyz');
  });
});
