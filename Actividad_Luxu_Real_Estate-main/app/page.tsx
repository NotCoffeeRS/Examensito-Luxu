import * as React from 'react'
import Hero from '@/components/home/Hero'
import CategoryFilter from '@/components/home/CategoryFilter'
import FeaturedCard from '@/components/home/FeaturedCard'
import PropertyCard from '@/components/home/PropertyCard'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const featuredProperties = [
  {
    id: 'f1',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop',
    title: 'The Glass Pavilion',
    price: '$5,250,000',
    address: 'Beverly Hills, California',
    beds: 5,
    baths: 4.5,
    sqft: '4,200 m²',
    badge: 'Exclusivo'
  },
  {
    id: 'f2',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
    title: 'Azure Heights Penthouse',
    price: '$3,800,000',
    address: 'Downtown, Vancouver',
    beds: 3,
    baths: 3,
    sqft: '2,100 m²',
    badge: 'Nuevo'
  }
]

const recentProperties = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
    title: 'Mansión Moderna Familiar',
    price: '$850,000',
    address: '123 Pine St, Seattle',
    beds: 3,
    baths: 2,
    sqft: '120m²',
    type: 'FOR SALE' as const
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop',
    title: 'Loft Urbano de Lujo',
    price: '$3,200',
    address: '456 Elm Ave, Portland',
    beds: 1,
    baths: 1,
    sqft: '85m²',
    type: 'FOR RENT' as const,
    isRental: true
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1512918766671-ad650b9b732d?q=80&w=2070&auto=format&fit=crop',
    title: 'Refugio en la Montaña',
    price: '$620,000',
    address: '789 Mountain Rd, Bend',
    beds: 2,
    baths: 2,
    sqft: '98m²',
    type: 'FOR SALE' as const
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1600607687940-47a0f925901e?q=80&w=2070&auto=format&fit=crop',
    title: 'Ático con Vistas al Mar',
    price: '$4,500',
    address: '321 Ocean Dr, Miami',
    beds: 3,
    baths: 3,
    sqft: '180m²',
    type: 'FOR RENT' as const,
    isRental: true
  }
]

export default function Home() {
  return (
    <main className="pb-20">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="py-12">
          <CategoryFilter />
        </section>

        <section className="mb-20">
          <div className="flex items-end justify-between mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-luxury-dark font-[Montserrat]">Colecciones Destacadas</h2>
              <p className="text-luxury-muted font-[Inter] text-base">Propiedades seleccionadas para los gustos más exigentes.</p>
            </div>
            <Button variant="ghost" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-luxury-blue hover:text-luxury-blue/80 transition-colors uppercase tracking-widest font-[Inter]">
              Ver todas <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {featuredProperties.map((prop) => (
              <FeaturedCard key={prop.id} {...prop} />
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="flex items-end justify-between mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-luxury-dark font-[Montserrat]">Nuevas Propiedades</h2>
              <p className="text-luxury-muted font-[Inter] text-base">Nuevas oportunidades exclusivas añadidas esta semana.</p>
            </div>
            <div className="hidden md:flex bg-luxury-bg p-1 rounded-sm border border-luxury-border">
              <Button size="sm" variant="ghost" className="bg-white shadow-sm text-luxury-dark font-semibold px-6">Todas</Button>
              <Button size="sm" variant="ghost" className="text-luxury-muted hover:text-luxury-dark px-6">Venta</Button>
              <Button size="sm" variant="ghost" className="text-luxury-muted hover:text-luxury-dark px-6">Alquiler</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {recentProperties.map((prop) => (
              <PropertyCard key={prop.id} {...prop} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button variant="outline" className="px-10 py-4 h-auto border-luxury-border text-luxury-dark hover:border-luxury-blue hover:text-luxury-blue transition-all rounded-sm font-[Inter] uppercase tracking-widest font-bold text-sm">
              Cargar más propiedades
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
