import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import FeaturedCard from '@/components/home/FeaturedCard'

describe('FeaturedCard', () => {
  const mockProps = {
    id: '1',
    image: 'https://example.com/featured.jpg',
    title: 'The Glass Pavilion',
    price: '$5,250,000',
    address: 'Beverly Hills, California',
    beds: 5,
    baths: 4.5,
    sqft: '4,200 m²',
    badge: 'Exclusive'
  }

  it('renders featured property image with correct alt text', () => {
    render(<FeaturedCard {...mockProps} />)
    const image = screen.getByAltText(mockProps.title)
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', expect.stringContaining('featured.jpg'))
  })

  it('renders property price and title', () => {
    render(<FeaturedCard {...mockProps} />)
    expect(screen.getByText(mockProps.price)).toBeInTheDocument()
    expect(screen.getByText(mockProps.title)).toBeInTheDocument()
  })

  it('renders property address with location icon', () => {
    render(<FeaturedCard {...mockProps} />)
    expect(screen.getByText(mockProps.address)).toBeInTheDocument()
  })

  it('renders property specifications (beds, baths, sqft)', () => {
    render(<FeaturedCard {...mockProps} />)
    expect(screen.getByText('5 Beds')).toBeInTheDocument()
    expect(screen.getByText('4.5 Baths')).toBeInTheDocument()
    expect(screen.getByText('4,200 m²')).toBeInTheDocument()
  })

  it('renders the featured badge', () => {
    render(<FeaturedCard {...mockProps} />)
    expect(screen.getByText('Exclusive')).toBeInTheDocument()
  })
})
