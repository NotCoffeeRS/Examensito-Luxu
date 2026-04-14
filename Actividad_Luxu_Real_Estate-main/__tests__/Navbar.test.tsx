import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Navbar from '@/components/layout/Navbar'

describe('Navbar', () => {
  it('renders the logo', () => {
    render(<Navbar />)
    expect(screen.getByText('LuxeEstate')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Navbar />)
    expect(screen.getAllByText('Buy').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Rent').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Sell').length).toBeGreaterThan(0)
  })

  it('renders action icons', () => {
    render(<Navbar />)
    expect(screen.getAllByTestId('search-icon').length).toBeGreaterThan(0)
    expect(screen.getAllByTestId('notifications-icon').length).toBeGreaterThan(0)
  })

  it('renders user profile avatar or fallback', () => {
    render(<Navbar />)
    const fallbacks = screen.queryAllByText('JD')
    const images = screen.queryAllByAltText('Profile')
    expect(fallbacks.length > 0 || images.length > 0).toBe(true)
  })

  it('toggles the mobile menu when clicking the menu button', () => {
    render(<Navbar />)
    
    // Initial state: mobile menu not in DOM
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument()
    
    // Find the menu button
    const menuButton = screen.getByRole('button', { name: /toggle menu/i })
    
    // Open menu
    fireEvent.click(menuButton)
    
    // Mobile menu should be present
    expect(screen.getByTestId('mobile-menu')).toBeInTheDocument()
    
    // Close menu
    fireEvent.click(menuButton)
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument()
  })
})
