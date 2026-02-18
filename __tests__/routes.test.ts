/**
 * Route Check - Next.js App Router route tests
 * Tests the application routing structure and configuration
 */

describe('Next.js App Router Configuration', () => {
  describe('Route structure', () => {
    it('root route "/" maps to app/page.tsx', () => {
      // In Next.js App Router, app/page.tsx = "/"
      const routeModule = require('../app/page')
      expect(routeModule.default).toBeDefined()
      expect(typeof routeModule.default).toBe('function')
    })

    it('layout.tsx provides the root layout', () => {
      const layoutModule = require('../app/layout')
      expect(layoutModule.default).toBeDefined()
      expect(typeof layoutModule.default).toBe('function')
    })

    it('metadata is exported from layout', () => {
      const { metadata } = require('../app/layout')
      expect(metadata).toBeDefined()
      expect(typeof metadata).toBe('object')
    })
  })

  describe('Next.js configuration', () => {
    it('next.config.js exports a configuration object', () => {
      const nextConfig = require('../next.config.js')
      expect(nextConfig).toBeDefined()
      expect(typeof nextConfig).toBe('object')
    })

    it('reactStrictMode is enabled', () => {
      const nextConfig = require('../next.config.js')
      expect(nextConfig.reactStrictMode).toBe(true)
    })
  })

  describe('TypeScript configuration', () => {
    it('tsconfig.json exists and is valid JSON', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig).toBeDefined()
      expect(tsconfig.compilerOptions).toBeDefined()
    })

    it('includes JSX support', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig.compilerOptions.jsx).toBeDefined()
    })

    it('has paths alias configured', () => {
      const tsconfig = require('../tsconfig.json')
      expect(tsconfig.compilerOptions.paths).toBeDefined()
    })
  })
})
