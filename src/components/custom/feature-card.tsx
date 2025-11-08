'use client';

import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red';
  features?: string[];
  imageUrl?: string;
}

export function FeatureCard({ 
  title, 
  description, 
  icon: Icon, 
  color, 
  features = [],
  imageUrl 
}: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const colorClasses = {
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      border: 'border-blue-100',
      hoverBorder: 'hover:border-blue-300',
      hoverShadow: 'hover:shadow-blue-100'
    },
    green: {
      bg: 'bg-green-100',
      text: 'text-green-600',
      border: 'border-green-100',
      hoverBorder: 'hover:border-green-300',
      hoverShadow: 'hover:shadow-green-100'
    },
    purple: {
      bg: 'bg-purple-100',
      text: 'text-purple-600',
      border: 'border-purple-100',
      hoverBorder: 'hover:border-purple-300',
      hoverShadow: 'hover:shadow-purple-100'
    },
    orange: {
      bg: 'bg-orange-100',
      text: 'text-orange-600',
      border: 'border-orange-100',
      hoverBorder: 'hover:border-orange-300',
      hoverShadow: 'hover:shadow-orange-100'
    },
    red: {
      bg: 'bg-red-100',
      text: 'text-red-600',
      border: 'border-red-100',
      hoverBorder: 'hover:border-red-300',
      hoverShadow: 'hover:shadow-red-100'
    }
  };

  const colors = colorClasses[color];

  return (
    <Card 
      className={`border-2 ${colors.border} ${colors.hoverBorder} transition-all duration-300 h-full group cursor-pointer ${
        isHovered ? `scale-105 shadow-lg ${colors.hoverShadow}` : 'hover:scale-105'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-6">
        {/* Icon and Title */}
        <div className="flex items-start space-x-4 mb-4">
          <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`h-6 w-6 ${colors.text}`} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">
              {title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 leading-relaxed">
          {description}
        </p>

        {/* Features List */}
        {features.length > 0 && (
          <div className="space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                <div className={`w-1.5 h-1.5 rounded-full ${colors.bg}`} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* Hover Indicator */}
        <div className={`mt-4 pt-4 border-t border-gray-100 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-500">
            <span>Learn more</span>
            <div className={`w-1.5 h-1.5 rounded-full ${colors.bg} animate-pulse`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}