'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StyledInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  variant?: 'default' | 'filled' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
}

const StyledInput = React.forwardRef<HTMLInputElement, StyledInputProps>(
  ({ className, icon: Icon, iconPosition = 'left', variant = 'default', size = 'md', ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-10 text-sm px-3',
      md: 'h-12 text-base px-4',
      lg: 'h-14 text-lg px-4'
    };

    const variantClasses = {
      default: 'bg-white border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100',
      filled: 'bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100',
      outlined: 'bg-transparent border-2 border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'
    };

    const iconPadding = {
      left: Icon ? 'pl-10' : '',
      right: Icon ? 'pr-10' : ''
    };

    return (
      <div className="relative w-full">
        {Icon && iconPosition === 'left' && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
        
        <input
          className={cn(
            'w-full rounded-xl transition-all duration-200 outline-none placeholder:text-gray-400 text-gray-900 font-medium',
            'hover:border-gray-300 hover:shadow-sm',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            sizeClasses[size],
            variantClasses[variant],
            iconPadding[iconPosition],
            className
          )}
          ref={ref}
          {...props}
        />
        
        {Icon && iconPosition === 'right' && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    );
  }
);

StyledInput.displayName = 'StyledInput';

export { StyledInput };