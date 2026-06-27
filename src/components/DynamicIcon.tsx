import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = "w-6 h-6", style }) => {
  if (!name) return <Icons.Zap className={className} style={style} />;
  
  // Clean name format if needed
  const cleanName = name.charAt(0).toUpperCase() + name.slice(1);
  const IconComponent = (Icons as any)[cleanName] || (Icons as any)[name] || Icons.Zap;
  
  return <IconComponent className={className} style={style} />;
};
