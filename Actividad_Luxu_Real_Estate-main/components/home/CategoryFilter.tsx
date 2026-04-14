'use client'

import * as React from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Button } from '@/components/ui/button'

const categories = [
  { value: 'all', label: 'Todas' },
  { value: 'house', label: 'Casas' },
  { value: 'apartment', label: 'Apartamentos' },
  { value: 'villa', label: 'Villas' },
  { value: 'penthouse', label: 'Áticos' },
]

export default function CategoryFilter() {
  const [value, setValue] = React.useState('all')

  return (
    <div className="flex items-center justify-center gap-4 py-6 px-4 overflow-x-auto no-scrollbar">
      <ToggleGroup 
        type="single" 
        value={value} 
        onValueChange={(val) => val && setValue(val)}
        className="flex gap-4"
      >
        {categories.map((cat) => (
          <ToggleGroupItem
            key={cat.value}
            value={cat.value}
            className="whitespace-nowrap px-8 py-2.5 rounded-sm border border-luxury-border bg-transparent text-luxury-muted hover:border-luxury-blue hover:text-luxury-blue data-[state=on]:bg-luxury-blue data-[state=on]:text-white data-[state=on]:border-luxury-blue transition-all duration-150 font-[Inter] text-sm uppercase tracking-wider font-medium"
          >
            {cat.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      
      <div className="h-8 w-px bg-luxury-border mx-2 hidden sm:block" />
      
      <Button variant="ghost" className="whitespace-nowrap flex items-center gap-2 px-6 py-2.5 rounded-sm border border-luxury-border text-luxury-muted hover:border-luxury-blue hover:text-luxury-blue hover:bg-transparent transition-all duration-150 font-[Inter] text-sm uppercase tracking-wider font-medium">
        <SlidersHorizontal className="h-4 w-4" />
        Filtros
      </Button>
    </div>
  )
}
