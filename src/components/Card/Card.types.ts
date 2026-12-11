// Card Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export type CardSize = 'small' | 'medium' | 'large';
export type CardVariant = 'default' | 'elevated' | 'tinted';
export type CardPadding = 'none' | 'small' | 'medium' | 'large';

export interface CardProps {
  /** Content to display inside the card */
  children?: string | React.ReactNode;
  
  /** Card size for content padding */
  size?: CardSize;
  
  /** Visual style variant of the card */
  variant?: CardVariant;
  
  /** Custom padding override */
  padding?: CardPadding;
  
  /** Whether the card is interactive (hover effects) */
  interactive?: boolean;
  
  /** Additional CSS class name(s) */
  className?: string;
  
  /** Click event handler */
  onClick?: (event: Event | React.MouseEvent | MouseEvent) => void;
}

export interface CardArgs {
  content?: string;
  size?: CardSize;
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
}