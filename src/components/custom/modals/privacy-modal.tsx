import { Modal } from '@/components/custom/modal';
import { Shield, Eye, Lock, UserCheck } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Privacy Policy" size="lg">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Commitment</h3>
          <p className="text-gray-700 leading-relaxed">
            At HireText, we take your privacy seriously. This policy explains how we collect, 
            use, and protect your personal information when you use our services.
          </p>
        </div>

        {/* Information We Collect */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <Eye className="h-5 w-5 mr-2 text-blue-600" />
            Information We Collect
          </h3>
          <div className="space-y-2 text-gray-700">
            <p><strong>Personal Information:</strong> Name, email, phone number, location</p>
            <p><strong>Professional Information:</strong> Work experience, education, skills</p>
            <p><strong>Usage Data:</strong> How you interact with our services</p>
            <p><strong>Device Information:</strong> Phone type, operating system</p>
          </div>
        </div>

        {/* How We Use Information */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <UserCheck className="h-5 w-5 mr-2 text-green-600" />
            How We Use Your Information
          </h3>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>Match you with relevant job opportunities</li>
            <li>Connect employers with suitable candidates</li>
            <li>Improve our services and user experience</li>
            <li>Send important updates and notifications</li>
            <li>Ensure platform security and prevent fraud</li>
          </ul>
        </div>

        {/* Data Protection */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <Lock className="h-5 w-5 mr-2 text-purple-600" />
            Data Protection
          </h3>
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-green-800 font-medium mb-2">We Never:</p>
            <ul className="text-green-700 text-sm space-y-1 list-disc list-inside">
              <li>Sell your personal data to third parties</li>
              <li>Share your contact information without permission</li>
              <li>Use your data for unrelated marketing</li>
            </ul>
          </div>
        </div>

        {/* Your Rights */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Access & Control</h4>
              <p className="text-gray-600 text-sm">
                You can access, update, or delete your personal information at any time
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Data Portability</h4>
              <p className="text-gray-600 text-sm">
                Request a copy of your data in a readable format
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Questions?</h3>
          <p className="text-gray-700">
            If you have any questions about our privacy practices, contact us at{' '}
            <a href="mailto:privacy@hiretext.ng" className="text-blue-600 hover:underline">
              privacy@hiretext.ng
            </a>
          </p>
        </div>
      </div>
    </Modal>
  );
}