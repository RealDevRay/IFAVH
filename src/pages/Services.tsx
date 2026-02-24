import { motion } from 'framer-motion';
import { 
  Building2, Users, UserCheck, Presentation, Rocket, GraduationCap,
  BarChart3, Wrench, Scale, Megaphone, Laptop, Globe, Leaf, Heart, HandHeart,
  Briefcase, FileText, Calculator, Settings, ClipboardList
} from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Access to Co-Working Spaces',
    description: 'Modern, fully-equipped workspaces designed to foster productivity and collaboration.',
    category: 'Workspace',
  },
  {
    icon: Users,
    title: 'Networking Events',
    description: 'Regular events, workshops, and meetups connecting members with a network of entrepreneurs, investors, and industry experts.',
    category: 'Networking',
  },
  {
    icon: UserCheck,
    title: 'Mentorship Programs',
    description: 'One-on-one sessions with experienced mentors from various sectors, providing guidance and advice.',
    category: 'Growth',
  },
  {
    icon: Presentation,
    title: 'Investor Pitching Opportunities',
    description: 'Exclusive chances to present to angel investors, venture capitalists, and private equity firms.',
    category: 'Funding',
  },
  {
    icon: Rocket,
    title: 'Acceleration and Incubation Programs',
    description: 'Tailored support programs including business model refinement, market strategy development, and operational scaling.',
    category: 'Growth',
  },
  {
    icon: GraduationCap,
    title: 'Professional Development Workshops',
    description: 'Sessions focused on skill-building, leadership, and industry-specific topics.',
    category: 'Learning',
  },
  {
    icon: BarChart3,
    title: 'Market Access and Insights',
    description: 'Reports, analytics, and consulting services to help understand market trends and opportunities.',
    category: 'Strategy',
  },
  {
    icon: Wrench,
    title: 'Product Development Support',
    description: 'Access to prototyping labs, design tools, and product testing resources for development and innovation.',
    category: 'Development',
  },
  {
    icon: Scale,
    title: 'Legal and Financial Advisory Services',
    description: 'Consultations on legal structuring, intellectual property, financial planning, and fundraising strategies.',
    category: 'Advisory',
  },
  {
    icon: Megaphone,
    title: 'Marketing and PR Support',
    description: 'Assistance with branding, digital marketing strategies, and public relations to increase visibility.',
    category: 'Marketing',
  },
  {
    icon: Laptop,
    title: 'Technology and Software Discounts',
    description: 'Preferential rates or free access to key software and technology services essential for business operations.',
    category: 'Technology',
  },
  {
    icon: Globe,
    title: 'Global Expansion Support',
    description: 'Guidance and resources for entering new markets, including legal compliance, market research, and localization strategies.',
    category: 'Expansion',
  },
  {
    icon: Leaf,
    title: 'Sustainability Consultations',
    description: 'Advice on implementing sustainable practices within your business operations and product lines.',
    category: 'Sustainability',
  },
  {
    icon: Heart,
    title: 'Health and Wellness Programs',
    description: 'Initiatives focused on the well-being of team members, including fitness classes, wellness workshops, and mental health support.',
    category: 'Wellness',
  },
  {
    icon: HandHeart,
    title: 'Community Engagement',
    description: 'Opportunities to participate in community projects, social impact initiatives, and sustainability efforts.',
    category: 'Community',
  },
  {
    icon: Briefcase,
    title: 'Business Mediation',
    description: 'Professional mediation services to resolve business disputes and conflicts.',
    category: 'Advisory',
  },
  {
    icon: FileText,
    title: 'Company Formation',
    description: 'Assistance with business registration, licensing, and legal entity setup.',
    category: 'Advisory',
  },
  {
    icon: Calculator,
    title: 'Tax Advisory',
    description: 'Expert guidance on tax planning, compliance, and optimization strategies.',
    category: 'Advisory',
  },
  {
    icon: Settings,
    title: 'Technical Consultation',
    description: 'Expert advice on technology infrastructure, software architecture, and technical implementation.',
    category: 'Technology',
  },
  {
    icon: ClipboardList,
    title: 'RFP and Tender Preparation',
    description: 'Professional assistance with request for proposal documents and tender submissions.',
    category: 'Strategy',
  },
];

const categories = Array.from(new Set(services.map(s => s.category)));

export default function Services() {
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
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy mb-6">
              Explore Our Range of Services and Solutions
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Comprehensive services designed to support your business at every stage of growth, 
              from ideation to global expansion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            <span className="px-4 py-2 bg-navy text-white rounded-full text-sm font-medium">
              All Services
            </span>
            {categories.map((category) => (
              <span
                key={category}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium hover:bg-navy/10 hover:text-navy transition-colors cursor-pointer"
              >
                {category}
              </span>
            ))}
          </motion.div>

          {/* Services List */}
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-orange/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-navy/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange/10 transition-colors">
                    <service.icon className="w-6 h-6 text-navy group-hover:text-orange transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-heading font-semibold text-navy group-hover:text-orange transition-colors">
                        {service.title}
                      </h3>
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                        {service.category}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sky-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Contact us today to learn more about how our services can help your business grow.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white rounded-xl font-medium hover:bg-navy-dark transition-colors"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
