import {
  Recycle, Leaf, DollarSign, Users, User, TreePine, Droplets,
  TrendingUp, MessageCircle, Truck, Clock, CheckCircle,
  type LucideIcon,
} from 'lucide-react'

const MAP: Record<string, LucideIcon> = {
  recycle: Recycle,
  leaf: Leaf,
  dollar: DollarSign,
  users: Users,
  user: User,
  tree: TreePine,
  droplet: Droplets,
  trend: TrendingUp,
  message: MessageCircle,
  truck: Truck,
  clock: Clock,
  check: CheckCircle,
}

export default function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = MAP[name] ?? Recycle
  return <Cmp className={className} />
}
