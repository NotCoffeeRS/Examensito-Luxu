import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Home from '@/app/page'

describe('Home Page Assembly', () => {
  it('renders all main sections', () => {
    render(<Home />)
    
    // Hero section
    expect(screen.getByText(/Find your/i)).toBeInTheDocument()
    expect(screen.getByText(/sanctuary/i)).toBeInTheDocument()
    
    // Category filters
    expect(screen.getAllByText('All').length).toBeGreaterThan(0)
    
    // Featured Collections
    expect(screen.getByText('Featured Collections')).toBeInTheDocument()
    
    // New in Market
    expect(screen.getByText('New in Market')).toBeInTheDocument()
  })

  it('renders Featured Cards', () => {
    render(<Home />)
    expect(screen.getByText('The Glass Pavilion')).toBeInTheDocument()
    expect(screen.getByText('Azure Heights Penthouse')).toBeInTheDocument()
  })

  it('renders Property Cards', () => {
    render(<Home />)
    expect(screen.getByText('Modern Family Home')).toBeInTheDocument()
    expect(screen.getByText('Urban Loft')).toBeInTheDocument()
  })

  it('uses responsive grid classes for main sections', () => {
    const { container } = render(<Home />)
    
    // Featured grid
    const featuredGrid = container.querySelector('.grid-cols-1.lg\\:grid-cols-2')
    expect(featuredGrid).toBeInTheDocument()
    
    // Recent grid
    const recentGrid = container.querySelector('.grid-cols-1.sm\\:grid-cols-2.lg\\:grid-cols-3.xl\\:grid-cols-4')
    expect(recentGrid).toBeInTheDocument()
  })
})
