import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import IdeaValidator from '@/components/tools/IdeaValidator';
import InvestorScorecard from '@/components/tools/InvestorScorecard';
import MentorMatchmaker from '@/components/tools/MentorMatchmaker';

const toolConfig = {
  validator: {
    title: 'AI Startup Idea Validator',
    subtitle: 'Validate your startup idea with AI',
    icon: Sparkles,
    description: 'Get instant feedback on your startup idea\'s viability, market potential, and areas for improvement.',
  },
  scorecard: {
    title: 'Investor-Ready Scorecard',
    subtitle: 'Check your investment readiness',
    icon: Sparkles,
    description: 'Evaluate how ready your startup is for investment with detailed scoring and recommendations.',
  },
  matchmaker: {
    title: 'Founder-Mentor Matchmaker',
    subtitle: 'Find your perfect mentor',
    icon: Sparkles,
    description: 'Get matched with experienced mentors from IFAVH\'s network based on your specific needs.',
  },
};

export default function ToolPage() {
  const { toolId } = useParams();
  const config = toolConfig[toolId as keyof typeof toolConfig];

  if (!config) {
    return (
      <div className="pt-[72px] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy mb-4">Tool Not Found</h1>
          <Link to="/tools" className="text-orange hover:underline">
            Back to Tools
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[72px] min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-navy transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tools
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-block px-3 py-1 bg-navy/10 rounded-full text-navy text-sm font-medium mb-2">
              {config.subtitle}
            </span>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-navy">
              {config.title}
            </h1>
            <p className="text-gray-600 mt-1">{config.description}</p>
          </motion.div>
        </div>
      </div>

      {/* Tool Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {toolId === 'validator' && <IdeaValidator />}
        {toolId === 'scorecard' && <InvestorScorecard />}
        {toolId === 'matchmaker' && <MentorMatchmaker />}
      </div>
    </div>
  );
}
