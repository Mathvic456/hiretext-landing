'use client';

import { 
  ArrowRight, MessageCircle, Smartphone, Users, CheckCircle, Star, 
  Play, Award, Clock, Shield, Heart, Zap, Globe, Mail, Phone,
  ChevronRight, Quote,
  ChevronDown,
  Twitter,
  Facebook,
  Linkedin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Navigation } from '@/components/custom/navigation';
import { ScrollToTop } from '@/components/custom/scroll-to-top';
import { WaitlistForm } from '@/components/custom/waitlist-form';
import { FeatureCard } from '@/components/custom/feature-card';
import { PricingCard } from '@/components/custom/pricing-card';
import { StyledInput } from '@/components/custom/styled-input';
import { AboutModal } from '@/components/custom/modals/about-modal';
import { ContactModal } from '@/components/custom/modals/contact-modal';
import { PrivacyModal } from '@/components/custom/modals/privacy-modal';
import { TermsModal } from '@/components/custom/modals/terms-modal';
import { SocialModal } from '@/components/custom/modals/social-modal';
import { useState } from 'react';





export default function Home() {

  // Modal states
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [socialPlatform, setSocialPlatform] = useState<'twitter' | 'linkedin' | 'facebook'>('twitter');


  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJoinWaitlist = (plan: string) => {
    console.log('Joining waitlist for plan:', plan);
    scrollToSection('#waitlist');
  };

  
  const handleSocialClick = (platform: 'twitter' | 'linkedin' | 'facebook') => {
    setSocialPlatform(platform);
    setSocialOpen(true);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="px-4 py-1 text-sm">
              🚀 Coming Soon
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Find Your Next Job
              <span className="text-blue-600 block">Via Simple Text</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              No apps, no complexity. Connect with employers using just SMS and WhatsApp. 
              Perfect for feature phones and smartphones alike.
            </p>
           <div className="flex flex-col sm:flex-row gap-4">
  <div className="flex-1">
    <StyledInput 
      type="email" 
      placeholder="Enter your email for early access"
      icon={Mail}
      variant="filled"
      size="lg"
      className="text-lg shadow-lg hover:shadow-xl transition-shadow duration-200"
    />
  </div>
  <Button 
    className="h-14 px-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl"
    onClick={() => scrollToSection('#waitlist')}
  >
    Join Waitlist <ArrowRight className="ml-2 h-5 w-5" />
  </Button>
</div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              </div>
              <span>Join 2,500+ early access users</span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-2xl border border-gray-200">
              <div className="space-y-4">
                <div className="bg-gray-100 rounded-lg p-4">
                  <div className="text-sm text-gray-600">USSD Code</div>
                  <div className="text-2xl font-mono font-bold text-blue-600">*123#</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 hover:bg-blue-50 rounded-lg cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>1. Register with USSD</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 hover:bg-blue-50 rounded-lg cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>2. Get matched jobs via SMS</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 hover:bg-blue-50 rounded-lg cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>3. Apply & connect with employers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">10K+</div>
            <div className="text-gray-600">Job Seekers</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">500+</div>
            <div className="text-gray-600">Companies</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">2K+</div>
            <div className="text-gray-600">Jobs Posted</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">95%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Built for Everyone
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Whether you use a basic phone or smartphone, HireText works for you
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            title="USSD Access"
            description="Register and search for jobs using simple USSD codes. No internet required. Works on any mobile phone."
            icon={Smartphone}
            color="blue"
            features={[
              "Works on any mobile phone",
              "No internet connection needed",
              "Simple menu-driven interface",
              "Available 24/7"
            ]}
          />

          <FeatureCard
            title="WhatsApp Integration"
            description="Smartphone users get enhanced experience with our WhatsApp bot for richer interactions and faster applications."
            icon={MessageCircle}
            color="green"
            features={[
              "Rich media support",
              "Instant notifications",
              "Easy CV upload",
              "Quick apply feature"
            ]}
          />

          <FeatureCard
            title="Company Dashboard"
            description="Employers manage applicants, post jobs, and hire efficiently through our powerful web dashboard."
            icon={Users}
            color="purple"
            features={[
              "Applicant tracking system",
              "One-click WhatsApp communication",
              "Advanced filtering",
              "Analytics and insights"
            ]}
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="container mx-auto px-4 py-16 bg-white scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Simple steps to get started with HireText
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* For Job Seekers */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center mb-8">For Job Seekers</h3>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Register via USSD', desc: 'Dial *123# and follow prompts to create your profile' },
                { step: '2', title: 'Choose Plan', desc: 'Select SMS (₦1,000), WhatsApp (₦1,000), or both (₦1,500)' },
                { step: '3', title: 'Get Job Alerts', desc: 'Receive matched job opportunities via your chosen channel' },
                { step: '4', title: 'Apply & Get Hired', desc: 'Apply with one click and connect directly with employers' }
              ].map((item) => (
                <div key={item.step} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">{item.step}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Companies */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center mb-8">For Companies</h3>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Create Account', desc: 'Sign up and subscribe to our ₦10,000/month plan' },
                { step: '2', title: 'Post Jobs', desc: 'List job openings with specific criteria and requirements' },
                { step: '3', title: 'Manage Applicants', desc: 'Screen, shortlist, and track candidates in your dashboard' },
                { step: '4', title: 'Hire Talent', desc: 'Connect via WhatsApp and make hiring decisions faster' }
              ].map((item) => (
                <div key={item.step} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">{item.step}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-16 bg-white rounded-3xl my-16 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Affordable Pricing
          </h2>
          <p className="text-xl text-gray-600">
            Choose the plan that works for you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            title="Job Seeker Pro"
            price="₦1,000"
            period="month"
            description="Perfect for individuals looking for their next opportunity"
            features={[
              "SMS Job Alerts",
              "USSD Application System", 
              "Profile Visibility to Employers",
              "Basic Job Matching",
              "Email Support"
            ]}
            badge="Most Popular"
            popular={true}
            variant="blue"
            onJoinWaitlist={handleJoinWaitlist}
          />

          <PricingCard
            title="Business Plan"
            price="₦10,000"
            period="month"
            description="For companies looking to hire the best talent"
            features={[
              "Unlimited Job Posts",
              "Advanced Applicant Dashboard",
              "WhatsApp Integration",
              "Candidate Screening Tools",
              "Priority Support",
              "Analytics & Reports"
            ]}
            badge="For Companies"
            popular={false}
            variant="green"
            onJoinWaitlist={handleJoinWaitlist}
          />
        </div>

        {/* Additional Plan for Job Seekers */}
        <div className="max-w-md mx-auto mt-12">
          <Card className="border-2 border-purple-200">
            <CardContent className="p-6 text-center">
              <Badge className="mb-3 bg-purple-600">WhatsApp Only</Badge>
              <h3 className="text-xl font-bold mb-2">WhatsApp Plan - ₦1,000/month</h3>
              <p className="text-gray-600 mb-4">For smartphone users who prefer WhatsApp</p>
              <Button 
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => handleJoinWaitlist('WhatsApp Plan')}
              >
                Join Waitlist
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
     <section id="faq" className="container mx-auto px-4 py-20 scroll-mt-20">
  <div className="text-center mb-16">
    <Badge variant="secondary" className="px-4 py-2 text-sm mb-4 bg-blue-100 text-blue-700">
      ❓ FAQ
    </Badge>
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
      Frequently Asked Questions
    </h2>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Everything you need to know about HireText
    </p>
  </div>

  <div className="max-w-3xl mx-auto">
    <Accordion type="single" collapsible className="w-full space-y-4">
      {[
        {
          question: "Do I need a smartphone to use HireText?",
          answer: "No! HireText works on any mobile phone. You can register and search for jobs using USSD codes (*123#). Smartphone users get the additional benefit of our WhatsApp bot for a richer experience.",
          icon: "📱"
        },
        {
          question: "How much does it cost?",
          answer: "For job seekers: ₦1,000/month for SMS plan, ₦1,000/month for WhatsApp plan, or ₦1,500/month for both. For companies: ₦10,000/month to post unlimited jobs and access our full candidate database with advanced features.",
          icon: "💰"
        },
        {
          question: "How do I apply for jobs via SMS?",
          answer: "When you receive a job alert via SMS, simply reply with the job code to apply. We'll automatically share your profile with the employer and notify you of next steps.",
          icon: "💬"
        },
        {
          question: "Can I update my profile after registration?",
          answer: "Yes! You can update your profile anytime by dialing the USSD code (*123#) again or through the WhatsApp bot. Your changes will be reflected immediately to employers.",
          icon: "🔄"
        },
        {
          question: "How do employers contact me?",
          answer: "Employers can contact you directly through WhatsApp or phone call if you're shortlisted. We never share your contact information without your permission during the application process.",
          icon: "👥"
        },
        {
          question: "What happens after I join the waitlist?",
          answer: "You'll be among the first to get access when we launch. We'll send you regular updates on our progress, and you'll get exclusive early-bird benefits including 1 month free and priority support.",
          icon: "🎯"
        }
      ].map((faq, index) => (
        <AccordionItem 
          key={index} 
          value={`item-${index + 1}`}
          className="bg-white border-2 border-gray-100 rounded-2xl px-6 transition-all duration-200 hover:border-blue-100 hover:shadow-lg"
        >
          <AccordionTrigger className="flex items-start space-x-4 text-left hover:no-underline group py-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 text-lg">
              {faq.icon}
            </div>
            <span className="flex-1 font-semibold text-lg text-gray-900 group-hover:text-blue-800 transition-colors pr-4">
              {faq.question}
            </span>
            <ChevronDown className="h-5 w-5 text-gray-400 transition-transform duration-200 flex-shrink-0 mt-1.5 group-hover:text-blue-600" />
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-gray-600 leading-relaxed px-14">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>

    {/* Support CTA */}
    <div className="mt-12 text-center">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h3>
        <p className="text-gray-600 mb-6">
          We're here to help you get the most out of HireText.
        </p>
        <Button 
          onClick={() => scrollToSection('#waitlist')}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl"
        >
          Contact Our Team
        </Button>
      </div>
    </div>
  </div>
</section> 

  {/* Final CTA */}
      <section id="waitlist" className="container mx-auto px-4 py-16 text-center scroll-mt-20">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 text-white">
          <Badge variant="secondary" className="mb-4 bg-blue-500 text-white">
            🎉 Limited Time Offer
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Job Search?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join our waitlist today and get <strong>1 month FREE</strong> when we launch. 
            Be among the first to experience HireText.
          </p>
          
          <div className="max-w-md mx-auto">
            <WaitlistForm />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex items-center space-x-2 text-sm opacity-90">
              <CheckCircle className="h-4 w-4 text-green-300" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2 text-sm opacity-90">
              <CheckCircle className="h-4 w-4 text-green-300" />
              <span>Early access benefits</span>
            </div>
            <div className="flex items-center space-x-2 text-sm opacity-90">
              <CheckCircle className="h-4 w-4 text-green-300" />
              <span>Priority customer support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
     <footer className="border-t border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="h-6 w-6 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">HireText</span>
              </div>
              <p className="text-gray-600 mb-4">
                Connecting job seekers and employers through simple text technology. 
                Making job search accessible to everyone.
              </p>
              <div className="flex space-x-3">
                <button 
                  onClick={() => handleSocialClick('twitter')}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => handleSocialClick('linkedin')}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => handleSocialClick('facebook')}
                  className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Job Seekers */}
            <div>
              <h3 className="font-semibold mb-4">For Job Seekers</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('#how-it-works')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">How It Works</button></li>
                <li><button onClick={() => scrollToSection('#pricing')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Pricing</button></li>
                <li><button onClick={() => scrollToSection('#faq')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">FAQ</button></li>
                <li><button onClick={() => scrollToSection('#testimonials')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Success Stories</button></li>
              </ul>
            </div>

            {/* Companies */}
            <div>
              <h3 className="font-semibold mb-4">For Companies</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('#how-it-works')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Hire Talent</button></li>
                <li><button onClick={() => scrollToSection('#pricing')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Pricing</button></li>
                <li><button onClick={() => scrollToSection('#testimonials')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Success Stories</button></li>
                <li><button onClick={() => scrollToSection('#waitlist')} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Get Early Access</button></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><button onClick={() => setAboutOpen(true)} className="text-gray-600 hover:text-blue-600 transition-colors text-left">About Us</button></li>
                <li><button onClick={() => setContactOpen(true)} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Contact</button></li>
                <li><button onClick={() => setPrivacyOpen(true)} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Privacy Policy</button></li>
                <li><button onClick={() => setTermsOpen(true)} className="text-gray-600 hover:text-blue-600 transition-colors text-left">Terms of Service</button></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
            <p>© 2025 HireText. All rights reserved. Making job search accessible to everyone.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
      <SocialModal 
        isOpen={socialOpen} 
        onClose={() => setSocialOpen(false)} 
        platform={socialPlatform}
      />   </div>
  );
}