import Image from 'next/image'
import { Heart, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface FeaturedCardProps {
  id: string
  image: string
  title: string
  price: string
  address: string
  beds: number
  baths: number
  sqft: string
  badge?: string
  className?: string
}

export default function FeaturedCard({
  image,
  title,
  price,
  address,
  badge,
  className,
}: FeaturedCardProps) {
  return (
    <Card className={cn("group relative rounded-sm overflow-hidden cursor-pointer border-none shadow-xl", className)}>
      <div className="aspect-video w-full overflow-hidden relative">
        <Image
          src={image}
          alt={title}
          fill
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {badge && (
          <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-widest text-white border border-white/30">
            {badge}
          </div>
        )}
        
        <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-luxury-accent transition-all">
          <Heart className="w-5 h-5" />
        </button>

        <div className="absolute bottom-8 left-8 right-8 text-white">
          <div className="flex justify-between items-end gap-4">
            <div className="space-y-2 max-w-[70%]">
              <p className="text-sm font-light font-[Inter] flex items-center gap-2 text-white/80">
                <MapPin className="w-4 h-4" /> {address}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold font-[Montserrat] leading-tight">
                {title}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-2xl md:text-3xl font-bold font-[Montserrat] text-white">{price}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
