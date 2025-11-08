import { Modal } from '@/components/custom/modal';
import { FileText, AlertTriangle, CheckCircle, HelpCircle, UserCheck } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Terms of Service" size="xl">
      <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Last Updated */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-gray-600">
            Effective date: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-yellow-800 mb-1">Important Notice</h4>
              <p className="text-yellow-700 text-sm">
                By using HireText, you agree to these terms. Please read them carefully.
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          <Section 
            title="1. Account Registration"
            icon={<UserCheck className="h-5 w-5" />}
          >
            <p>You must provide accurate information when creating your account. You are responsible for maintaining the confidentiality of your account credentials.</p>
          </Section>

          <Section 
            title="2. Job Seeker Responsibilities"
            icon={<CheckCircle className="h-5 w-5" />}
          >
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              <li>Provide truthful and accurate information in your profile</li>
              <li>Only apply for jobs you are genuinely interested in and qualified for</li>
              <li>Respond promptly to employer communications</li>
              <li>Notify employers if you are no longer available</li>
            </ul>
          </Section>

          <Section 
            title="3. Employer Responsibilities"
            icon={<CheckCircle className="h-5 w-5" />}
          >
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              <li>Post genuine job opportunities with accurate descriptions</li>
              <li>Respond to applicants in a timely manner</li>
              <li>Do not discriminate against applicants</li>
              <li>Honor the terms and conditions of posted positions</li>
            </ul>
          </Section>

          <Section 
            title="4. Service Usage"
            icon={<HelpCircle className="h-5 w-5" />}
          >
            <p>You agree not to misuse the HireText service. Prohibited activities include:</p>
            <ul className="space-y-1 list-disc list-inside text-gray-700 mt-2">
              <li>Posting false or misleading information</li>
              <li>Harassing other users</li>
              <li>Attempting to bypass our security measures</li>
              <li>Using the service for illegal purposes</li>
            </ul>
          </Section>

          <Section 
            title="5. Payments and Refunds"
            icon={<FileText className="h-5 w-5" />}
          >
            <p>Subscription fees are billed in advance. Refunds are available within 7 days of purchase if the service has not been substantially used.</p>
          </Section>

          <Section 
            title="6. Termination"
            icon={<AlertTriangle className="h-5 w-5" />}
          >
            <p>We reserve the right to suspend or terminate accounts that violate these terms. You may cancel your subscription at any time.</p>
          </Section>
        </div>

        {/* Acceptance */}
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-gray-700">
            By using HireText, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        </div>
      </div>
    </Modal>
  );
}

// Helper component for sections
function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
        <span className="text-blue-600 mr-2">{icon}</span>
        {title}
      </h3>
      <div className="text-gray-700 leading-relaxed">
        {children}
      </div>
    </div>
  );
}