"use client"


"use client"

import Icon from '@/app/components/Icon'

/**
 * Interface for individual feature highlight items
 */
interface FeatureItem {
  text: string
  iconName: 'robot' | 'sparkles' | 'rocket' | 'bolt' | 'play' | 'arrow-right' | 'loader'
  color: 'green' | 'blue' | 'pink'
}

/**
 * Props interface for the FeatureHighlights component
 */
interface FeatureHighlightsProps {
  features?: FeatureItem[]
  className?: string
}

/**
 * FeatureHighlights component with animated gradient indicators
 * Displays trust signals and key features with colorful animations
 */
const FeatureHighlights = ({
  features = [
    { text: "Free to try", iconName: "sparkles", color: "green" },
    { text: "No signup required", iconName: "rocket", color: "blue" },
    { text: "Instant results", iconName: "bolt", color: "pink" }
  ],
  className = ""
}: FeatureHighlightsProps) => {

  /**
   * Get gradient classes based on color variant
   */
  const getGradientColor = (color: 'green' | 'blue' | 'pink') => {
    switch (color) {
      case 'green':
        return "bg-gradient-to-r from-green-400 to-emerald-500"
      case 'blue':
        return "bg-gradient-to-r from-blue-400 to-purple-500"
      case 'pink':
        return "bg-gradient-to-r from-pink-400 to-red-500"
      default:
        return "bg-gradient-to-r from-green-400 to-emerald-500"
    }
  }

  return (
    <div className={`flex flex-wrap justify-center gap-6 text-sm text-gray-600 mt-8 ${className}`}>
      {features.map((feature, index) => (
        <div key={index} className="flex items-center gap-2">
          <span 
            className={`w-2 h-2 ${getGradientColor(feature.color)} rounded-full animate-pulse`}
          ></span>
          <Icon name={feature.iconName} size="sm" className="text-gray-600" />
          {feature.text}
        </div>
      ))}
    </div>
  )
}

export default FeatureHighlights