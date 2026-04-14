import Image from 'next/image'
import { Heart, Bed, Bath, Square } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface PropertyCardProps {
  id: string
  image: string
  title: string
  price: string
  address: string
  beds: number
  baths: number
  sqft: string
  type: 'FOR SALE' | 'FOR RENT'
  isRental?: boolean
  className?: string
}

export default function PropertyCard({
  image,
  title,
  price,
  address,
  beds,
  baths,
  sqft,
  type,
  isRental,
  className,
}: PropertyCardProps) {
  return (
    <Card className={cn("group cursor-pointer bg-white border border-luxury-border rounded-sm hover:-translate-y-0.5 hover:shadow-lg transition-all duration-250", className)}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-luxury-blue hover:text-white transition-colors text-luxury-dark">
          <Heart className="w-4 h-4" />
        </button>
        <Badge 
          className={cn(
            "absolute top-4 left-4 text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider text-white border-none",
            type === 'FOR SALE' ? "bg-luxury-blue" : "bg-luxury-accent"
          )}
        >
          {type}
        </Badge>
      </div>
      <CardContent className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-semibold text-xl text-luxury-dark font-[Montserrat]">
            {price}
            {isRental && <span className="text-sm font-normal text-luxury-muted">/mes</span>}
          </h3>
        </div>
        <h4 className="text-luxury-dark font-medium truncate mb-1 font-[Montserrat]">
          {title}
        </h4>
        <p className="text-luxury-muted text-sm mb-4 font-[Inter]">
          {address}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-luxury-border">
          <div className="flex items-center gap-2 text-luxury-muted text-xs font-[Inter]">
            <Bed className="w-4 h-4 text-luxury-blue/70" />
            <span>{beds} Hab</span>
          </div>
          <div className="flex items-center gap-2 text-luxury-muted text-xs font-[Inter]">
            <Bath className="w-4 h-4 text-luxury-blue/70" />
            <span>{baths} Baños</span>
          </div>
          <div className="flex items-center gap-2 text-luxury-muted text-xs font-[Inter]">
            <Square className="w-4 h-4 text-luxury-blue/70" />
            <span>{sqft}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
