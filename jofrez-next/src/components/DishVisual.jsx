import Image from 'next/image'
import { Beef, Bean, CookingPot, Drumstick, EggFried, Fish, Flame, Salad, Soup, Utensils, Wheat } from 'lucide-react'

const icons = { Beef, Bean, CookingPot, Drumstick, EggFried, Fish, Flame, Salad, Soup, Utensils, Wheat }

function iconFor(name) {
  if (/Sinigang|Lugaw|Lomi|Bihon|Chami/.test(name)) return 'Soup'
  if (/Silog|Egg/.test(name)) return 'EggFried'
  if (/Bangus|Salmon|Fish|Pusit/.test(name)) return 'Fish'
  if (/Chicken/.test(name)) return 'Drumstick'
  if (/Beef|Burger/.test(name)) return 'Beef'
  if (/Chopsuey|Pakbet|Mushroom/.test(name)) return 'Salad'
  if (/Beans/.test(name)) return 'Bean'
  if (/Sizzling/.test(name)) return 'Flame'
  if (/Chaofan|Rice/.test(name)) return 'Wheat'
  if (/Humba|Paksiw|Binagoongan/.test(name)) return 'CookingPot'
  return 'Utensils'
}

export default function DishVisual({ dish, thumbnail = false }) {
  if (dish.src) {
    return <Image src={dish.src} alt={thumbnail ? '' : dish.alt} loading={thumbnail ? 'lazy' : 'eager'} />
  }
  const Icon = icons[iconFor(dish.alt)]
  return (
    <span className="dish-symbol" aria-hidden="true">
      <Icon size={56} strokeWidth={1.5} />
    </span>
  )
}
