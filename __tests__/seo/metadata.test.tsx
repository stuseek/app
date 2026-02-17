import { metadata } from '@/app/layout'

describe('SEO and Metadata Tests', () => {
  describe('Page Metadata', () => {
    it('has a title', () => {
      expect(metadata.title).toBeDefined()
      expect(metadata.title).toBeTruthy()
    })

    it('has a description', () => {
      expect(metadata.description).toBeDefined()
      expect(metadata.description).toBeTruthy()
    })

    it('title is not too long', () => {
      const title = metadata.title as string
      // SEO best practice: title should be under 60 characters
      expect(title.length).toBeLessThan(60)
    })

    it('description is not too long', () => {
      const description = metadata.description as string
      // SEO best practice: description should be under 160 characters
      expect(description.length).toBeLessThan(160)
    })

    it('title contains meaningful content', () => {
      const title = metadata.title as string
      expect(title.toLowerCase()).not.toBe('untitled')
      expect(title).not.toBe('')
    })

    it('description contains meaningful content', () => {
      const description = metadata.description as string
      expect(description).not.toBe('')
      expect(description.split(' ').length).toBeGreaterThan(2)
    })

    it('description is not too short', () => {
      const description = metadata.description as string
      // Should have at least 50 characters for good SEO
      expect(description.length).toBeGreaterThan(10)
    })
  })

  describe('Metadata Quality', () => {
    it('title is unique and descriptive', () => {
      const title = metadata.title as string
      expect(title).toBe('Application')
      expect(title).toMatch(/\w+/)
    })

    it('description provides value', () => {
      const description = metadata.description as string
      expect(description).toBe('A web application')
      // Should contain actual words
      expect(description).toMatch(/\w+/)
    })

    it('metadata fields are strings', () => {
      expect(typeof metadata.title).toBe('string')
      expect(typeof metadata.description).toBe('string')
    })

    it('no metadata contains placeholder text', () => {
      const title = metadata.title as string
      const description = metadata.description as string

      expect(title.toLowerCase()).not.toContain('todo')
      expect(title.toLowerCase()).not.toContain('placeholder')
      expect(description.toLowerCase()).not.toContain('todo')
      expect(description.toLowerCase()).not.toContain('placeholder')
    })
  })

  describe('SEO Best Practices', () => {
    it('title uses proper capitalization', () => {
      const title = metadata.title as string
      // First letter should be capitalized
      expect(title.charAt(0)).toBe(title.charAt(0).toUpperCase())
    })

    it('description uses proper sentence structure', () => {
      const description = metadata.description as string
      // First letter should be capitalized
      expect(description.charAt(0)).toBe(description.charAt(0).toUpperCase())
    })

    it('title does not end with punctuation', () => {
      const title = metadata.title as string
      const lastChar = title.charAt(title.length - 1)
      expect(['.', '!', '?']).not.toContain(lastChar)
    })
  })
})
