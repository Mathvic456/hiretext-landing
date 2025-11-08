'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle, Loader2, Mail, User, Smartphone, MessageCircle } from 'lucide-react';
import { StyledInput } from '@/components/custom/styled-input';

export function WaitlistForm() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    phone: '',
    userType: '' as 'job-seeker' | 'employer' | '',
    planType: '' as 'sms' | 'whatsapp' | 'both' | ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Enhanced validation
    if (!formData.userType || !formData.email || !formData.name) {
      setError('Please fill in all required fields');
      setIsLoading(false);
      return;
    }

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', formData);
      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <Card className="w-full max-w-md mx-auto border-green-200 shadow-xl">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">You're on the List! 🎉</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thank you for joining our waitlist. We'll notify you when HireText launches and give you early access.
          </p>
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-4">
            <p className="text-sm text-green-800 font-medium">
              <strong>What's next?</strong> We'll send you exclusive updates and you'll be among the first to try HireText with special early-bird benefits.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-0">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Join the Waitlist</h3>
          <p className="text-gray-600">Be the first to experience HireText</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <StyledInput
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
                icon={User}
                variant="filled"
                size="lg"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <StyledInput
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
                icon={Mail}
                variant="filled"
                size="lg"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                Phone Number
              </label>
              <StyledInput
                id="phone"
                type="tel"
                placeholder="+234 800 000 0000"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                icon={Smartphone}
                variant="filled"
                size="lg"
              />
            </div>
          </div>

          {/* User Type Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              I am a: <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                  formData.userType === 'job-seeker'
                    ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-sm'
                }`}
                onClick={() => handleInputChange('userType', 'job-seeker')}
              >
                <div className="font-semibold">Job Seeker</div>
                <div className="text-xs text-gray-500 mt-1">Looking for work</div>
              </button>
              <button
                type="button"
                className={`p-4 border-2 rounded-xl text-center transition-all duration-200 ${
                  formData.userType === 'employer'
                    ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:shadow-sm'
                }`}
                onClick={() => handleInputChange('userType', 'employer')}
              >
                <div className="font-semibold">Employer</div>
                <div className="text-xs text-gray-500 mt-1">Hiring talent</div>
              </button>
            </div>
          </div>

          {/* Plan Selection (only for job seekers) */}
          {formData.userType === 'job-seeker' && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Preferred plan:
              </label>
              <div className="space-y-3">
                {[
                  { 
                    id: 'sms', 
                    label: 'SMS Plan', 
                    desc: 'Basic job alerts via SMS', 
                    price: '₦1,000/month',
                    icon: Smartphone
                  },
                  { 
                    id: 'whatsapp', 
                    label: 'WhatsApp Plan', 
                    desc: 'Enhanced experience via WhatsApp', 
                    price: '₦1,000/month',
                    icon: MessageCircle
                  },
                  { 
                    id: 'both', 
                    label: 'Combo Plan', 
                    desc: 'Both SMS & WhatsApp', 
                    price: '₦1,500/month',
                    icon: MessageCircle
                  }
                ].map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    className={`w-full p-4 border-2 rounded-xl text-left transition-all duration-200 ${
                      formData.planType === plan.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                    }`}
                    onClick={() => handleInputChange('planType', plan.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          formData.planType === plan.id ? 'bg-blue-100' : 'bg-gray-100'
                        }`}>
                          <plan.icon className={`h-4 w-4 ${
                            formData.planType === plan.id ? 'text-blue-600' : 'text-gray-600'
                          }`} />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{plan.label}</div>
                          <div className="text-sm text-gray-600">{plan.desc}</div>
                        </div>
                      </div>
                      <div className="text-sm font-bold text-blue-600 whitespace-nowrap">{plan.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center space-x-3 text-red-600 bg-red-50 border border-red-200 rounded-xl p-4">
              <XCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl"
            disabled={!formData.userType || !formData.email || !formData.name || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                Joining Waitlist...
              </>
            ) : (
              <>
                Join Waitlist Now
                <div className="ml-2 text-blue-100 text-sm font-normal">
                  Get 1 month free at launch
                </div>
              </>
            )}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            By joining, you agree to receive updates about HireText. We respect your privacy - no spam, ever.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}