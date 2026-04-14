import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CategoryFilter from '@/components/home/CategoryFilter'

describe('CategoryFilter', () => {
  it('renders all category options', () => {
    render(<CategoryFilter />)
    expect(screen.getByText('All')).toBeInTheDocument()
    expect(screen.getByText('House')).toBeInTheDocument()
    expect(screen.getByText('Apartment')).toBeInTheDocument()
    expect(screen.getByText('Villa')).toBeInTheDocument()
    expect(screen.getByText('Penthouse')).toBeInTheDocument()
  })

  it('renders the filter button', () => {
    render(<CategoryFilter />)
    expect(screen.getByRole('button', { name: /filters/i })).toBeInTheDocument()
  })

  it('changes selection when a category is clicked', () => {
    render(<CategoryFilter />)
    const houseButton = screen.getByRole('button', { name: 'House' })
    const allButton = screen.getByRole('button', { name: 'All' })
    
    // Initial state (All is selected)
    expect(allButton).toHaveAttribute('aria-pressed', 'true')
    expect(houseButton).toHaveAttribute('aria-pressed', 'false')
    
    // Click House
    fireEvent.click(houseButton)
    
    // House should be selected
    expect(houseButton).toHaveAttribute('aria-pressed', 'true')
    expect(allButton).toHaveAttribute('aria-pressed', 'false')
  })
})
