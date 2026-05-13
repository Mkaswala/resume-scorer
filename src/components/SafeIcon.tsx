'use client';

import React from 'react';
import * as LucideIcons from 'lucide-react';
import { LucideProps } from 'lucide-react';

/**
 * SafeIcon Component
 * 
 * A robust wrapper for Lucide icons that prevents application crashes 
 * when an icon name is missing or misspelled.
 * 
 * Features:
 * - Case-insensitive lookup (attempts to normalize to PascalCase)
 * - Fallback rendering instead of crashing
 * - Supports all standard Lucide props
 */

interface SafeIconProps extends LucideProps {
  name: string;
  fallback?: React.ElementType;
}

// Map of common brand icons that aren't in Lucide
const BRAND_ICONS: Record<string, React.ElementType> = {
  Github: ({ className, ...props }: any) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Google: ({ className, ...props }: any) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg> // Simplified placeholder for Google
  )
};

export const SafeIcon = ({ name, fallback, ...props }: SafeIconProps) => {
  // 1. Check brand icons first
  if (BRAND_ICONS[name]) {
    const BrandIcon = BRAND_ICONS[name];
    return <BrandIcon {...props} />;
  }

  // 2. Normalize name (e.g., github -> Github, check-circle -> CheckCircle)
  const normalizedName = name
    .split(/[-_ ]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');

  // 3. Try to get icon from Lucide
  const Icon = (LucideIcons as any)[normalizedName] || (LucideIcons as any)[name];

  if (!Icon) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[SafeIcon] Icon "${name}" (normalized: "${normalizedName}") not found in lucide-react.`);
    }
    
    // 4. Return fallback or a generic circle
    const FallbackIcon = fallback || LucideIcons.AlertCircle || LucideIcons.HelpCircle;
    return FallbackIcon ? <FallbackIcon {...props} /> : null;
  }

  return <Icon {...props} />;
};

export default SafeIcon;
