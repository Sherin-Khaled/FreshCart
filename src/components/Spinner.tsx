'use client'
import { GridLoader } from 'react-spinners'

export default function Spinner({
  size = 12,
  color = '#10B981', // tailwind brand-600
  className = '',
}: { size?: number; color?: string; className?: string }) {
  return (
    <div className={`grid place-items-center py-16 ${className}`}>
      <GridLoader size={size} color={color} />
    </div>
  )
}
