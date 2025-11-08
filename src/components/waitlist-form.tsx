// components/waitlist-form.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle } from 'lucide-react';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState<'job-seeker' | 'employer' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log({ email, userType });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">You're on the List!</h3>
          <p className="text-gray-600">
            Thank you for joining our waitlist. We'll notify you when HireText launches.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">I am a:</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={userType === 'job-seeker' ? 'default' : 'outline'}
                onClick={() => setUserType('job-seeker')}
                className="w-full"
              >
                Job Seeker
              </Button>
              <Button
                type="button"
                variant={userType === 'employer' ? 'default' : 'outline'}
                onClick={() => setUserType('employer')}
                className="w-full"
              >
                Employer
              </Button>
            </div>
          </div>
          
          <div>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={!userType || !email}
          >
            Join Waitlist
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}