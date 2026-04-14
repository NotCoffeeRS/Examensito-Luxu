import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Hero from '@/components/home/Hero'

describe('Hero Section', () => {
  it('renders the headline', () => {
    render(<Hero />)
    expect(screen.getByText(/Find your/i)).toBeInTheDocument()
    expect(screen.getByText(/sanctuary/i)).toBeInTheDocument()
  })

  it('renders the search input and button', () => {
    render(<Hero />)
    expect(screen.getByPlaceholderText(/Search by city, neighborhood, or address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument()
  })
})
