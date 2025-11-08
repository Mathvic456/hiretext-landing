import { Modal } from '@/components/custom/modal';
import { Twitter, Linkedin, Facebook, MessageCircle, Mail } from 'lucide-react';

interface SocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: 'twitter' | 'linkedin' | 'facebook';
}

export function SocialModal({ isOpen, onClose, platform }: SocialModalProps) {
  const platformConfig = {
    twitter: {
      name: 'Twitter',
      icon: Twitter,
      color: 'bg-blue-500',
      handle: '@hiretext_ng',
      url: 'https://twitter.com/hiretext_ng',
      description: 'Follow us for job tips, updates, and success stories'
    },
    linkedin: {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'bg-blue-600',
      handle: 'HireText Nigeria',
      url: 'https://linkedin.com/company/hiretext-ng',
      description: 'Connect with us for professional networking and hiring insights'
    },
    facebook: {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-blue-700',
      handle: 'HireTextNG',
      url: 'https://facebook.com/hiretextng',
      description: 'Join our community for job opportunities and career advice'
    }
  };

  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Follow us on ${config.name}`} size="sm">
      <div className="p-6 text-center">
        {/* Platform Icon */}
        <div className={`w-20 h-20 ${config.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
          <Icon className="h-10 w-10 text-white" />
        </div>

        {/* Platform Info */}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{config.name}</h3>
        <p className="text-gray-600 mb-4">{config.description}</p>

        {/* Handle */}
        <div className="bg-gray-100 rounded-xl p-4 mb-6">
          <p className="text-sm text-gray-600 mb-1">Our {config.name} handle:</p>
          <p className="text-lg font-semibold text-gray-900">{config.handle}</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <a
            href={config.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            <Icon className="h-5 w-5 mr-2" />
            Follow on {config.name}
          </a>

          <button
            onClick={onClose}
            className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Maybe Later
          </button>
        </div>

        {/* Additional Options */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-3">Other ways to connect:</p>
          <div className="flex justify-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
              <MessageCircle className="h-4 w-4" />
              <span className="text-sm">WhatsApp</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
              <Mail className="h-4 w-4" />
              <span className="text-sm">Email</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}