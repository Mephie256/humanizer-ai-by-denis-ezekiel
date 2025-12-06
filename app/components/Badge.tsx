"use client"

import Icon from '@/app/components/Icon'

/**
 * Props interface for the Badge component
 */
interface BadgeProps {
  children: React.ReactNode
  iconName?: 'robot' | 'sparkles' | 'rocket' | 'bolt' | 'play' | 'arrow-right' | 'loader'
  variant?: 'primary' | 'secondary' | 'success'
  className?: string
}

/**
 * Badge component with gradient styling for hero sections
 * Provides consistent badge styling across the application
 */
const Badge = ({ 
  children, 
  iconName = 'sparkles', 
  variant = 'primary',
  className = "" 
}: BadgeProps) => {
  
  /**
   * Get variant-specific styling classes
   */
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return "bg-gradient-to-r from-blue-100 to-purple-100 border-blue-200 text-blue-800"
      case 'secondary':
        return "bg-gradient-to-r from-gray-100 to-gray-200 border-gray-300 text-gray-700"
      case 'success':
        return "bg-gradient-to-r from-green-100 to-emerald-100 border-green-200 text-green-800"
      default:
        return "bg-gradient-to-r from-blue-100 to-purple-100 border-blue-200 text-blue-800"
    }
  }

  return (
    <span 
      className={`
        ${getVariantClasses()}
        px-4 py-2 rounded-full font-medium shadow-sm font-lora flex items-center gap-2
        ${className}
      `}
    >
      <Icon name={iconName} size="sm" />
      {children}
    </span>
  )
}

export default Badge