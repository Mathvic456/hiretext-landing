'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Star, Zap, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  badge?: string;
  popular?: boolean;
  variant: 'blue' | 'green' | 'purple' | 'orange';
  onJoinWaitlist: (plan: string) => void;
  className?: string;
}

export function PricingCard({
  title,
  price,
  period,
  description,
  features,
  badge,
  popular = false,
  variant = 'blue',
  onJoinWaitlist,
  className
}: PricingCardProps) {
  const colorClasses = {
    blue: {
      gradient: 'from-blue-500 to-cyan-500',
      light: 'from-blue-50 to-cyan-50',
      badge: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      button: 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600',
      text: 'text-blue-600',
      border: 'border-blue-200',
      shadow: 'shadow-blue-100'
    },
    green: {
      gradient: 'from-green-500 to-emerald-500',
      light: 'from-green-50 to-emerald-50',
      badge: 'bg-gradient-to-r from-green-500 to-emerald-500',
      button: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600',
      text: 'text-green-600',
      border: 'border-green-200',
      shadow: 'shadow-green-100'
    },
    purple: {
      gradient: 'from-purple-500 to-pink-500',
      light: 'from-purple-50 to-pink-50',
      badge: 'bg-gradient-to-r from-purple-500 to-pink-500',
      button: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
      text: 'text-purple-600',
      border: 'border-purple-200',
      shadow: 'shadow-purple-100'
    },
    orange: {
      gradient: 'from-orange-500 to-red-500',
      light: 'from-orange-50 to-red-50',
      badge: 'bg-gradient-to-r from-orange-500 to-red-500',
      button: 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600',
      text: 'text-orange-600',
      border: 'border-orange-200',
      shadow: 'shadow-orange-100'
    }
  };

  const colors = colorClasses[variant];

  return (
    <Card className={cn(
      "border-2 transition-all duration-300 hover:shadow-xl h-full flex flex-col",
      popular ? `shadow-lg ${colors.shadow} ${colors.border} scale-105` : `shadow-md ${colors.border} hover:scale-105`,
      className
    )}>
      {/* Header */}
      <div className={cn(
        "p-6 border-b text-center",
        popular ? `bg-gradient-to-br ${colors.light}` : "bg-white"
      )}>
        {badge && (
          <Badge className={cn(
            "mb-3 text-white border-0 px-3 py-1 text-xs font-semibold",
            colors.badge
          )}>
            {popular ? <Star className="h-3 w-3 mr-1 fill-white" /> : <Crown className="h-3 w-3 mr-1" />}
            {badge}
          </Badge>
        )}
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        
        <div className="flex items-baseline justify-center gap-1 mb-2">
          <span className="text-4xl font-bold text-gray-900">{price}</span>
          <span className="text-gray-600">/{period}</span>
        </div>
        
        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      <CardContent className="p-6 flex-1 flex flex-col">
        {/* Features */}
        <div className="space-y-3 mb-6 flex-1">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle className={cn("h-5 w-5 flex-shrink-0 mt-0.5", colors.text)} />
              <span className="text-gray-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button 
          className={cn(
            "w-full text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105",
            colors.button
          )}
          onClick={() => onJoinWaitlist(title)}
        >
          {popular ? (
            <>
              <Zap className="h-4 w-4 mr-2" />
              Get Started
            </>
          ) : (
            "Choose Plan"
          )}
        </Button>

        {/* Additional Info */}
        {popular && (
          <div className="mt-4 p-3 bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-800 text-center font-medium">
              🎉 Most chosen plan by job seekers
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}