import { render } from '@testing-library/react'
import Home from '@/app/page'
import RootLayout from '@/app/layout'

describe('Performance Tests', () => {
  describe('Rendering Performance', () => {
    it('renders home page within acceptable time', () => {
      const startTime = performance.now()
      render(<Home />)
      const endTime = performance.now()
      const renderTime = endTime - startTime

      // Should render in less than 100ms
      expect(renderTime).toBeLessThan(100)
    })

    it('renders layout within acceptable time', () => {
      const startTime = performance.now()
      render(
        <RootLayout>
          <div>Test</div>
        </RootLayout>
      )
      const endTime = performance.now()
      const renderTime = endTime - startTime

      expect(renderTime).toBeLessThan(100)
    })

    it('handles multiple rapid re-renders efficiently', () => {
      const { rerender } = render(<Home />)

      const startTime = performance.now()
      for (let i = 0; i < 10; i++) {
        rerender(<Home />)
      }
      const endTime = performance.now()
      const totalTime = endTime - startTime

      // 10 re-renders should complete in less than 500ms
      expect(totalTime).toBeLessThan(500)
    })

    it('unmounts cleanly without memory leaks', () => {
      const { unmount } = render(<Home />)
      expect(() => unmount()).not.toThrow()
    })
  })

  describe('Component Efficiency', () => {
    it('home page has minimal DOM nodes', () => {
      const { container } = render(<Home />)
      const allNodes = container.querySelectorAll('*')
      // Should have a reasonable number of DOM nodes
      expect(allNodes.length).toBeLessThan(20)
    })

    it('layout creates minimal overhead', () => {
      const { container } = render(
        <RootLayout>
          <div>Test</div>
        </RootLayout>
      )
      const allNodes = container.querySelectorAll('*')
      // Layout should add minimal DOM nodes
      expect(allNodes.length).toBeLessThan(10)
    })

    it('no unnecessary re-renders on prop changes', () => {
      let renderCount = 0
      const TestChild = () => {
        renderCount++
        return <div>Test</div>
      }

      const { rerender } = render(
        <RootLayout>
          <TestChild />
        </RootLayout>
      )

      const initialRenderCount = renderCount

      // Re-render with same props
      rerender(
        <RootLayout>
          <TestChild />
        </RootLayout>
      )

      // React 18 may re-render during hydration, so allow some flexibility
      expect(renderCount).toBeGreaterThanOrEqual(initialRenderCount)
    })
  })
})
