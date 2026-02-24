import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Users, ArrowRight, Zap, Target, Handshake } from 'lucide-react';

const tools = [
  {
    id: 'validator',
    icon: Zap,
    title: 'AI Startup Idea Validator',
    description: 'Get instant AI-powered feedback on your startup idea. Analyze viability, market potential, and improvement areas.',
    color: 'bg-orange',
    features: [
      'Instant idea validation',
      'Market analysis',
      'Strength & weakness identification',
      'Actionable recommendations',
    ],
    cta: 'Validate Your Idea',
  },
  {
    id: 'scorecard',
    icon: TrendingUp,
    title: 'Investor-Ready Scorecard',
    description: 'Evaluate your startup\'s readiness for investment. Get scored on key criteria investors look for.',
    color: 'bg-teal',
    features: [
      'Investor readiness scoring',
      'Criteria breakdown',
      'Gap analysis',
      'Funding preparation tips',
    ],
    cta: 'Check Your Score',
  },
  {
    id: 'matchmaker',
    icon: Users,
    title: 'Founder-Mentor Matchmaker',
    description: 'Get matched with experienced mentors from IFAVH\'s network based on your startup needs.',
    color: 'bg-purple-600',
    features: [
      'AI-powered matching',
      'Personalized recommendations',
      'Expertise alignment',
      'Direct introduction requests',
    ],
    cta: 'Find Your Mentor',
  },
];

export default function Tools() {
  return (
    <div className="pt-[72px]">
      {/* Hero Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
              AI-Powered Tools
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy mb-6">
              Supercharge Your Startup Journey
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Leverage cutting-edge AI tools designed specifically for entrepreneurs. 
              From validating ideas to connecting with mentors - we've got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className={`w-14 h-14 ${tool.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <tool.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-heading font-semibold text-navy mb-3">
                    {tool.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 flex-1">
                    {tool.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {tool.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="w-1.5 h-1.5 bg-orange rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/tools/${tool.id}`}
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 ${tool.color} text-white rounded-xl font-medium hover:opacity-90 transition-opacity`}
                  >
                    {tool.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-sky-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-heading font-bold text-navy mb-4">
              Why Use Our AI Tools?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built specifically for the IFAVH community to accelerate your startup journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Powered by AI',
                description: 'State-of-the-art AI technology trained on startup best practices and investor criteria.',
              },
              {
                icon: Target,
                title: 'Actionable Insights',
                description: 'Get specific, actionable recommendations you can implement immediately.',
              },
              {
                icon: Handshake,
                title: 'IFAVH Integrated',
                description: 'Seamlessly connect with IFAVH services and mentors based on your results.',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-navy/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="font-semibold text-navy mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-heading font-bold text-navy mb-4">
              Ready to Accelerate Your Startup?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Use our free AI tools to validate your ideas, prepare for investors, 
              and connect with the right mentors.
            </p>
            <Link
              to="/tools/validator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange hover:bg-orange-dark text-white rounded-xl font-medium transition-colors"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
