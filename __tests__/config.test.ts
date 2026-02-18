/**
 * Configuration Tests - Next.js and project configuration validation
 */

describe('Next.js Config', () => {
  let nextConfig: Record<string, unknown>

  beforeAll(() => {
    nextConfig = require('../next.config.js')
  })

  it('config is a plain object', () => {
    expect(typeof nextConfig).toBe('object')
    expect(nextConfig).not.toBeNull()
  })

  it('reactStrictMode is enabled', () => {
    expect(nextConfig.reactStrictMode).toBe(true)
  })

  it('does not have experimental features that may break builds', () => {
    // appDir is stable in Next.js 13+; no flags needed
    expect(nextConfig).not.toHaveProperty('experimental.appDir')
  })
})

describe('TypeScript Config', () => {
  let tsconfig: Record<string, Record<string, unknown>>

  beforeAll(() => {
    tsconfig = require('../tsconfig.json')
  })

  it('strict mode is enabled', () => {
    expect(tsconfig.compilerOptions.strict).toBe(true)
  })

  it('noEmit is set (Next.js handles compilation)', () => {
    expect(tsconfig.compilerOptions.noEmit).toBe(true)
  })

  it('jsx is set to preserve', () => {
    expect(tsconfig.compilerOptions.jsx).toBe('preserve')
  })

  it('moduleResolution is bundler', () => {
    expect(tsconfig.compilerOptions.moduleResolution).toBe('bundler')
  })

  it('@/* path alias is defined', () => {
    const paths = tsconfig.compilerOptions.paths as Record<string, string[]>
    expect(paths['@/*']).toBeDefined()
    expect(paths['@/*']).toContain('./*')
  })

  it('includes dom lib', () => {
    const lib = tsconfig.compilerOptions.lib as string[]
    expect(lib).toContain('dom')
  })

  it('incremental compilation is enabled', () => {
    expect(tsconfig.compilerOptions.incremental).toBe(true)
  })

  it('esModuleInterop is enabled', () => {
    expect(tsconfig.compilerOptions.esModuleInterop).toBe(true)
  })
})

describe('Package.json', () => {
  let pkg: Record<string, unknown>

  beforeAll(() => {
    pkg = require('../package.json')
  })

  it('has a name', () => {
    expect(pkg.name).toBeTruthy()
  })

  it('has required scripts', () => {
    const scripts = pkg.scripts as Record<string, string>
    expect(scripts.dev).toBeDefined()
    expect(scripts.build).toBeDefined()
    expect(scripts.test).toBeDefined()
  })

  it('test script uses jest', () => {
    const scripts = pkg.scripts as Record<string, string>
    expect(scripts.test).toContain('jest')
  })

  it('react is in dependencies', () => {
    const deps = pkg.dependencies as Record<string, string>
    expect(deps.react).toBeDefined()
  })

  it('react-dom is in dependencies', () => {
    const deps = pkg.dependencies as Record<string, string>
    expect(deps['react-dom']).toBeDefined()
  })

  it('jest is in devDependencies', () => {
    const devDeps = pkg.devDependencies as Record<string, string>
    expect(devDeps.jest).toBeDefined()
  })

  it('@testing-library/react is in devDependencies', () => {
    const devDeps = pkg.devDependencies as Record<string, string>
    expect(devDeps['@testing-library/react']).toBeDefined()
  })
})
