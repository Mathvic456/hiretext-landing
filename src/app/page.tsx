'use client';

import { 
  ArrowRight, MessageCircle, Smartphone, Users, CheckCircle, Star, 
  Play, Award, Clock, Shield, Heart, Zap, Globe, Mail, Phone,
  ChevronRight, Quote,
  ChevronDown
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

export default function Home() {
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

      {/* Testimonials Section */}
      <section id="testimonials" className="container mx-auto px-4 py-16 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            Hear from people who found jobs through HireText
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              name: 'Chiamaka O.', 
              role: 'Marketing Manager', 
              text: 'Found my dream job in 2 weeks! The WhatsApp bot made applying so easy. No more filling out long forms.' 
            },
            { 
              name: 'Emeka T.', 
              role: 'Software Developer', 
              text: 'As someone who prefers feature phones, HireText was a game-changer for my job search. Got 3 interviews in one week!' 
            },
            { 
              name: 'Amina S.', 
              role: 'HR Recruiter', 
              text: 'We\'ve hired 15 amazing candidates through HireText. The quality of applicants and the platform\'s efficiency is outstanding.' 
            }
          ].map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-blue-600 mb-4 opacity-70" />
                <p className="text-gray-600 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
<section id="pricing" className="container mx-auto px-4 py-20 scroll-mt-20">
  <div className="text-center mb-16">
    <Badge className="px-4 py-2 text-sm mb-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0">
      💰 Pricing
    </Badge>
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
      Simple, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Transparent</span> Pricing
    </h2>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      No hidden fees. No surprises. Choose the plan that fits your needs.
    </p>
  </div>

  {/* Toggle Switch for Annual/Monthly - Optional */}
  <div className="flex justify-center mb-12">
    <div className="bg-gray-100 rounded-2xl p-1 flex">
      <button className="px-6 py-3 rounded-xl font-semibold text-gray-700 bg-white shadow-sm transition-all duration-300">
        Monthly
      </button>
      <button className="px-6 py-3 rounded-xl font-semibold text-gray-500 hover:text-gray-700 transition-all duration-300">
        Annual <span className="text-green-500 text-sm">(Save 20%)</span>
      </button>
    </div>
  </div>

  <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
    {/* WhatsApp Plan */}
    <div className="group relative">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
      <PricingCard
        title="WhatsApp Plan"
        price="₦1,000"
        period="month"
        description="Perfect for smartphone users who prefer WhatsApp"
        features={[
          "WhatsApp Job Alerts",
          "Quick Apply via WhatsApp", 
          "Rich Media Support",
          "Instant Notifications",
          "Profile Updates via Chat",
          "Basic Job Matching"
        ]}
        badge="Popular"
        popular={false}
        variant="purple"
        onJoinWaitlist={handleJoinWaitlist}
        className="relative bg-white"
      />
    </div>

    {/* Job Seeker Pro - Featured */}
    <div className="group relative lg:scale-105 lg:-translate-y-4">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur opacity-30 group-hover:opacity-40 transition duration-300"></div>
      <PricingCard
        title="Job Seeker Pro"
        price="₦1,000"
        period="month"
        description="Complete SMS solution for all mobile phones"
        features={[
          "SMS Job Alerts",
          "USSD Application System", 
          "Profile Visibility to Employers",
          "Advanced Job Matching",
          "Priority Applicant Status",
          "Email & SMS Support",
          "CV Storage & Access"
        ]}
        badge="Most Popular"
        popular={true}
        variant="blue"
        onJoinWaitlist={handleJoinWaitlist}
        className="relative bg-gradient-to-b from-blue-50 to-white border-blue-200 shadow-xl"
      />
    </div>

    {/* Business Plan */}
    <div className="group relative">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
      <PricingCard
        title="Business Plan"
        price="₦10,000"
        period="month"
        description="Complete hiring solution for companies"
        features={[
          "Unlimited Job Posts",
          "Advanced Applicant Dashboard",
          "WhatsApp & SMS Integration",
          "AI Candidate Screening",
          "Priority Customer Support",
          "Advanced Analytics & Reports",
          "Bulk Candidate Management",
          "Custom Branding"
        ]}
        badge="For Companies"
        popular={false}
        variant="green"
        onJoinWaitlist={handleJoinWaitlist}
        className="relative bg-white"
      />
    </div>
  </div>

  {/* Combo Plan - Centered below */}
  <div className="max-w-2xl mx-auto mt-16 group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
    <Card className="relative border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
      <CardContent className="p-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 px-4 py-2">
            🚀 Best Value
          </Badge>
          <Badge variant="outline" className="border-orange-300 text-orange-600">
            Save ₦500/month
          </Badge>
        </div>
        
        <div className="flex items-baseline justify-center gap-2 mb-4">
          <h3 className="text-2xl font-bold text-gray-900">Combo Plan</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-orange-600">₦1,500</span>
            <span className="text-gray-600">/month</span>
          </div>
        </div>

        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Get the best of both worlds - SMS and WhatsApp. Perfect for maximum reach and convenience.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6 text-sm text-left">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>All SMS Plan Features</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>All WhatsApp Features</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>Dual Channel Alerts</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>Cross-Platform Sync</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>Priority Matching</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs">✓</span>
              </div>
              <span>Enhanced Visibility</span>
            </div>
          </div>
        </div>

        <Button 
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          onClick={() => handleJoinWaitlist('Combo Plan')}
        >
          Get Best Value Deal
        </Button>

        <p className="text-xs text-gray-500 mt-3">
          Save ₦500 compared to buying plans separately
        </p>
      </CardContent>
    </Card>
  </div>

  {/* Trust Indicators */}
  <div className="mt-16 text-center">
    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-center gap-3 text-gray-600">
        <Shield className="h-5 w-5 text-green-500" />
        <span className="font-medium">Secure Payment</span>
      </div>
      <div className="flex items-center justify-center gap-3 text-gray-600">
        <Clock className="h-5 w-5 text-blue-500" />
        <span className="font-medium">Cancel Anytime</span>
      </div>
      <div className="flex items-center justify-center gap-3 text-gray-600">
        <Heart className="h-5 w-5 text-red-500" />
        <span className="font-medium">7-Day Support</span>
      </div>
    </div>
  </div>

  {/* Enterprise Solution */}
  <div className="mt-16 text-center">
    <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 border border-gray-200">
      <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <Award className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Enterprise Solution?</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Custom pricing for large organizations with unique hiring needs.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          variant="outline"
          className="border-blue-200 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl"
          onClick={() => handleJoinWaitlist('Enterprise Plan')}
        >
          Contact Sales
        </Button>
        <Button 
          className="bg-gray-800 hover:bg-gray-900 px-8 py-3 rounded-xl"
          onClick={() => handleJoinWaitlist('Enterprise Demo')}
        >
          Request Demo
        </Button>
      </div>
    </div>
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
</section> {/* Final CTA */}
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
                <button className="text-gray-400 hover:text-blue-600 transition-colors">
                  <span className="sr-only">Twitter</span>
                  {/* Add social icons here */}
                </button>
                <button className="text-gray-400 hover:text-blue-600 transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  {/* Add social icons here */}
                </button>
                <button className="text-gray-400 hover:text-blue-600 transition-colors">
                  <span className="sr-only">Facebook</span>
                  {/* Add social icons here */}
                </button>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Job Seekers</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('#how-it-works')} className="text-gray-600 hover:text-blue-600 transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('#pricing')} className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</button></li>
                <li><button onClick={() => scrollToSection('#faq')} className="text-gray-600 hover:text-blue-600 transition-colors">FAQ</button></li>
                <li><button onClick={() => scrollToSection('#testimonials')} className="text-gray-600 hover:text-blue-600 transition-colors">Success Stories</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Companies</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('#how-it-works')} className="text-gray-600 hover:text-blue-600 transition-colors">Hire Talent</button></li>
                <li><button onClick={() => scrollToSection('#pricing')} className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</button></li>
                <li><button onClick={() => scrollToSection('#testimonials')} className="text-gray-600 hover:text-blue-600 transition-colors">Success Stories</button></li>
                <li><button onClick={() => scrollToSection('#waitlist')} className="text-gray-600 hover:text-blue-600 transition-colors">Get Early Access</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
            <p>© 2025 HireText. All rights reserved. Making job search accessible to everyone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}