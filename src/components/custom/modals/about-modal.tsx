import { Modal } from '@/components/custom/modal';
import { MessageCircle, Users, Target, Globe } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="About HireText" size="lg">
      <div className="p-6 space-y-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="h-10 w-10 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Mission</h3>
          <p className="text-gray-600 text-lg">
            Making job search accessible to everyone, regardless of their device or internet access.
          </p>
        </div>

        {/* Story */}
        <div className="bg-blue-50 rounded-xl p-6">
          <h4 className="text-xl font-semibold text-gray-900 mb-3">Our Story</h4>
          <p className="text-gray-700 leading-relaxed">
            HireText was born from a simple observation: while smartphone usage is growing, 
            millions of people still rely on basic feature phones for communication. We believe 
            everyone deserves equal access to job opportunities, regardless of their device.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            By leveraging universal technologies like USSD and SMS, we're breaking down barriers 
            and connecting talented individuals with employers in the most accessible way possible.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">For Everyone</h4>
            <p className="text-gray-600 text-sm">
              Works on any mobile phone, from basic feature phones to smartphones
            </p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Accessibility First</h4>
            <p className="text-gray-600 text-sm">
              No apps to download, no internet required for basic functionality
            </p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Globe className="h-6 w-6 text-orange-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Nigerian Focus</h4>
            <p className="text-gray-600 text-sm">
              Built specifically for the Nigerian job market and mobile landscape
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-xl font-semibold text-gray-900 mb-4">The Team</h4>
          <p className="text-gray-700">
            We're a passionate team of developers, designers, and entrepreneurs committed to 
            solving real problems in the Nigerian job market. Our diverse backgrounds in 
            technology, HR, and social impact drive our mission forward.
          </p>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white text-center">
          <h4 className="text-xl font-bold mb-2">Join Our Mission</h4>
          <p className="mb-4 opacity-90">
            Help us make job search accessible to millions of Nigerians
          </p>
          <div className="flex gap-3 justify-center">
            <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Careers
            </button>
            <button className="px-4 py-2 border border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}