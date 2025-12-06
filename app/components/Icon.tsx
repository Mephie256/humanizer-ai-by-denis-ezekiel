"use client";

/**
 * Props interface for the Icon component
 */
interface IconProps {
  name:
    | "robot"
    | "sparkles"
    | "rocket"
    | "bolt"
    | "play"
    | "arrow-right"
    | "loader";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Icon component with SVG icons to replace emojis
 * Provides consistent iconography across the application
 */
const Icon = ({ name, size = "md", className = "" }: IconProps) => {
  /**
   * Get size classes based on size variant
   */
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "w-4 h-4";
      case "md":
        return "w-5 h-5";
      case "lg":
        return "w-6 h-6";
      default:
        return "w-5 h-5";
    }
  };

  /**
   * Get SVG path based on icon name
   */
  const getIconPath = () => {
    switch (name) {
      case "robot":
        return (
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        );
      case "sparkles":
        return (
          <path
            fillRule="evenodd"
            d="M5 2a1 1 0 011 1v1a1 1 0 01-2 0V3a1 1 0 011-1zM4 5a1 1 0 100 2v6a1 1 0 001 1h6a1 1 0 001-1V7a1 1 0 100-2H4zM3 5a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM5 4a1 1 0 000 2h6a1 1 0 100-2H5z"
            clipRule="evenodd"
          />
        );
      case "rocket":
        return (
          <path
            fillRule="evenodd"
            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 16l6-6a5 5 0 00-6-6 5 5 0 00-6 6l6 6.15V16z"
            clipRule="evenodd"
          />
        );
      case "bolt":
        return (
          <path
            fillRule="evenodd"
            d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
            clipRule="evenodd"
          />
        );
      case "play":
        return (
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
            clipRule="evenodd"
          />
        );
      case "arrow-right":
        return (
          <path
            fillRule="evenodd"
            d="M5 10a.75.75 0 01.75-.75h6.638L10.23 7.29a.75.75 0 111.04-1.08l3.5 3.25a.75.75 0 010 1.08l-3.5 3.25a.75.75 0 11-1.04-1.08l2.158-1.96H5.75A.75.75 0 015 10z"
            clipRule="evenodd"
          />
        );
      case "loader":
        return (
          <path
            fillRule="evenodd"
            d="M10 3a7 7 0 100 14 7 7 0 000-14zM2 10a8 8 0 1116 0 8 8 0 01-16 0z"
            clipRule="evenodd"
            opacity="0.25"
          />
        );
      default:
        return null;
    }
  };

  return (
    <svg
      className={`${getSizeClasses()} ${className}`}
      fill="currentColor"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      {getIconPath()}
    </svg>
  );
};

export default Icon;
