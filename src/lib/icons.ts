import {
  Map,
  Shovel,
  Building2,
  BrickWall,
  Zap,
  Paintbrush,
  Sparkles,
  BookA,
  HardHat,
  type LucideIcon,
} from 'lucide-react'

const IconMap: Record<string, LucideIcon> = {
  Map,
  Shovel,
  Building2,
  BrickWall,
  Zap,
  Paintbrush,
  Sparkles,
  BookA,
  HardHat,
}

export function getIconByName(name: string): LucideIcon {
  return IconMap[name] || BookA
}
