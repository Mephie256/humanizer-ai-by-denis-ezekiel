/**
 * Utility functions for the humanizer engine
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines class names with tailwind-merge for optimal CSS class handling
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random float between min and max
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Shuffle an array using Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get a random element from an array
 */
export function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Capitalize the first letter of a string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Calculate text similarity using Levenshtein distance
 */
export function calculateSimilarity(str1: string, str2: string): number {
  const matrix = Array(str2.length + 1)
    .fill(null)
    .map(() => Array(str1.length + 1).fill(null));

  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;

  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1, // deletion
        matrix[j - 1][i] + 1, // insertion
        matrix[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  const maxLength = Math.max(str1.length, str2.length);
  return maxLength === 0 ? 1 : 1 - matrix[str2.length][str1.length] / maxLength;
}

/**
 * Debounce function execution
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
}

/**
 * Format processing time for display
 */
export function formatProcessingTime(milliseconds: number): string {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  }
  return `${(milliseconds / 1000).toFixed(1)}s`;
}

/**
 * Calculate confidence level label
 */
export function getConfidenceLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Very Good";
  if (score >= 70) return "Good";
  if (score >= 60) return "Fair";
  return "Needs Improvement";
}

/**
 * Get risk level color for UI display
 */
export function getRiskLevelColor(risk: "low" | "medium" | "high"): string {
  switch (risk) {
    case "low":
      return "text-green-600";
    case "medium":
      return "text-yellow-600";
    case "high":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
}

/**
 * Validate input text
 */
export function validateInputText(text: string): {
  isValid: boolean;
  error?: string;
} {
  if (!text || text.trim().length === 0) {
    return { isValid: false, error: "Text cannot be empty" };
  }

  if (text.trim().length < 10) {
    return {
      isValid: false,
      error: "Text is too short (minimum 10 characters)",
    };
  }

  if (text.length > 10000) {
    return {
      isValid: false,
      error: "Text is too long (maximum 10,000 characters)",
    };
  }

  return { isValid: true };
}

/**
 * Extract key metrics for display
 */
export function extractDisplayMetrics(result: any) {
  const wordCount = result.humanizedText
    .split(/\s+/)
    .filter((word: string) => word.length > 0).length;
  const characterCount = result.humanizedText.length;

  return {
    confidence: Math.round(result.confidence || 0),
    processingTime: formatProcessingTime(result.processingTime || 0),
    wordCount: wordCount,
    characterCount: characterCount,
    transformationsCount: result.transformations?.length || 0,
    readabilityScore: Math.round(result.metrics?.readabilityScore || 0),
    aiRiskLevel: result.metrics?.aiDetectionRisk || "medium",
    humanlikenessPercent: Math.round(
      (result.metrics?.humanlikenessscore || 0.5) * 100
    ),
    semanticPreservation: Math.round(
      (result.metrics?.semanticPreservation || 0.8) * 100
    ),
    originalityIndex: Math.round(
      (result.metrics?.originalityIndex || 0.2) * 100
    ),
  };
}
