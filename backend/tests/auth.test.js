const request = require('supertest');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

// Set env vars before requiring app
process.env.JWT_SECRET = 'test-secret-key';
process.env.MONGODB_URI = 'mongodb://localhost:27017/test-app-auth';
process.env.NODE_ENV = 'test';

// Mock mongoose to avoid real DB connections
jest.mock('mongoose', () => {
  const actual = jest.requireActual('mongoose');
  return {
    ...actual,
    connect: jest.fn().mockResolvedValue({}),
  };
});

// Mock the User model
jest.mock('../src/models/User');
const User = require('../src/models/User');

// Mock morgan to suppress logs
jest.mock('morgan', () => () => (req, res, next) => next());

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const authRoutes = require('../src/routes/auth');
const userRoutes = require('../src/routes/users');

// Build test app without DB connection
const app = express();
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

describe('Health Check', () => {
  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('POST /api/auth/register', () => {
  afterEach(() => jest.clearAllMocks());

  it('registers a new user and returns token', async () => {
    const mockUser = { _id: 'user123', email: 'test@example.com', name: 'Test User' };
    User.create.mockResolvedValue(mockUser);

    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@example.com', password: 'password123', name: 'Test User' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
    expect(res.body.user.email).toBe('test@example.com');
  });

  it('returns 400 if email already in use (duplicate key)', async () => {
    const dupError = new Error('Duplicate');
    dupError.code = 11000;
    User.create.mockRejectedValue(dupError);

    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'existing@example.com', password: 'password123', name: 'Existing' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'Email already in use');
  });

  it('returns 400 on validation error', async () => {
    User.create.mockRejectedValue(new Error('Validation failed'));

    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'bad', password: '123', name: '' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('token is a valid JWT', async () => {
    const mockUser = { _id: 'user456', email: 'jwt@example.com', name: 'JWT Test' };
    User.create.mockResolvedValue(mockUser);

    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'jwt@example.com', password: 'password123', name: 'JWT Test' });

    expect(res.status).toBe(201);
    const decoded = jwt.verify(res.body.token, process.env.JWT_SECRET);
    expect(decoded).toHaveProperty('id', 'user456');
  });

  it('returns 400 when body is missing required fields', async () => {
    User.create.mockRejectedValue(new Error('name is required'));

    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@example.com' });

    expect(res.status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  afterEach(() => jest.clearAllMocks());

  it('logs in with valid credentials', async () => {
    const mockUser = {
      _id: 'user789',
      email: 'login@example.com',
      name: 'Login User',
      comparePassword: jest.fn().mockResolvedValue(true),
    };
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(mockUser) });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'password123' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('user');
  });

  it('returns 401 when user not found', async () => {
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nouser@example.com', password: 'password123' });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid credentials');
  });

  it('returns 401 when password is wrong', async () => {
    const mockUser = {
      _id: 'user789',
      email: 'user@example.com',
      comparePassword: jest.fn().mockResolvedValue(false),
    };
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(mockUser) });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user@example.com', password: 'wrongpassword' });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid credentials');
  });

  it('returns 500 on server error', async () => {
    User.findOne.mockReturnValue({ select: jest.fn().mockRejectedValue(new Error('DB error')) });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'user@example.com', password: 'password123' });

    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error');
  });

  it('login token contains correct user id', async () => {
    const mockUser = {
      _id: 'user-id-abc',
      email: 'tokentest@example.com',
      comparePassword: jest.fn().mockResolvedValue(true),
    };
    User.findOne.mockReturnValue({ select: jest.fn().mockResolvedValue(mockUser) });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'tokentest@example.com', password: 'password123' });

    expect(res.status).toBe(200);
    const decoded = jwt.verify(res.body.token, process.env.JWT_SECRET);
    expect(decoded.id).toBe('user-id-abc');
  });
});

describe('GET /api/users/me', () => {
  afterEach(() => jest.clearAllMocks());

  const getValidToken = (id = 'user-test-id') =>
    jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1h' });

  it('returns 401 when no token provided', async () => {
    const res = await request(app).get('/api/users/me');
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'No token provided');
  });

  it('returns 401 when invalid token provided', async () => {
    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', 'Bearer invalid.token.here');
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid token');
  });

  it('returns user profile with valid token', async () => {
    const mockUser = { _id: 'user-test-id', email: 'me@example.com', name: 'Me' };
    User.findById.mockResolvedValue(mockUser);

    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${getValidToken('user-test-id')}`);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ email: 'me@example.com' });
  });

  it('returns 404 when user not found in DB', async () => {
    User.findById.mockResolvedValue(null);

    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${getValidToken('nonexistent')}`);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error', 'User not found');
  });

  it('returns 500 on DB error in /me', async () => {
    User.findById.mockRejectedValue(new Error('DB error'));

    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${getValidToken()}`);

    expect(res.status).toBe(500);
  });

  it('rejects expired token', async () => {
    const expiredToken = jwt.sign({ id: 'user-test-id' }, process.env.JWT_SECRET, { expiresIn: '-1s' });

    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${expiredToken}`);

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid token');
  });

  it('rejects token with wrong secret', async () => {
    const wrongToken = jwt.sign({ id: 'user-test-id' }, 'wrong-secret');

    const res = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${wrongToken}`);

    expect(res.status).toBe(401);
  });
});
