import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import PropertyCard from '@/components/home/PropertyCard'

describe('PropertyCard', () => {
  const mockProps = {
    id: '1',
    image: 'https://example.com/image.jpg',
    title: 'Modern Family Home',
    price: '$850,000',
    address: '123 Pine St, Seattle',
    beds: 3,
    baths: 2,
    sqft: '120m²',
    type: 'FOR SALE' as const
  }

  it('renders property image with correct alt text', () => {
    render(<PropertyCard {...mockProps} />)
    const image = screen.getByAltText(mockProps.title)
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', expect.stringContaining('image.jpg'))
  })

  it('renders property price and title', () => {
    render(<PropertyCard {...mockProps} />)
    expect(screen.getByText(mockProps.price)).toBeInTheDocument()
    expect(screen.getByText(mockProps.title)).toBeInTheDocument()
  })

  it('renders property address', () => {
    render(<PropertyCard {...mockProps} />)
    expect(screen.getByText(mockProps.address)).toBeInTheDocument()
  })

  it('renders property specifications (beds, baths, sqft)', () => {
    render(<PropertyCard {...mockProps} />)
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('120m²')).toBeInTheDocument()
  })

  it('renders the correct type badge', () => {
    render(<PropertyCard {...mockProps} />)
    expect(screen.getByText('FOR SALE')).toBeInTheDocument()
  })

  it('renders "per month" for rentals', () => {
    render(<PropertyCard {...mockProps} price="$3,200" isRental={true} />)
    expect(screen.getByText('$3,200')).toBeInTheDocument()
    expect(screen.getByText('/mo')).toBeInTheDocument()
  })
})
