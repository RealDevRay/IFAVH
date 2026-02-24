import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, BarChart3, Wrench, Scale, Megaphone, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: GraduationCap,
    title: 'Professional Development Workshops',
    description: 'Sessions focused on skill-building, leadership, and industry-specific topics.',
    color: 'bg-orange/10 text-orange',
  },
  {
    icon: BarChart3,
    title: 'Market Access and Insights',
    description: 'Reports, analytics, and consulting services to help understand market trends and opportunities.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: Wrench,
    title: 'Product Development Support',
    description: 'Access to prototyping labs, design tools, and product testing resources for development and innovation.',
    color: 'bg-navy/10 text-navy',
  },
  {
    icon: Scale,
    title: 'Legal and Financial Advisory',
    description: 'Consultations on legal structuring, intellectual property, financial planning, and fundraising strategies.',
    color: 'bg-orange/10 text-orange',
  },
  {
    icon: Megaphone,
    title: 'Marketing and PR Support',
    description: 'Assistance with branding, digital marketing strategies, and public relations to increase visibility.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: Laptop,
    title: 'Technology and Software Discounts',
    description: 'Preferential rates or free access to key software and technology services essential for business operations.',
    color: 'bg-navy/10 text-navy',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-sky-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            Explore Our Range of Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions designed to support your business at every stage of growth
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full">
                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            className="bg-navy hover:bg-navy-dark text-white px-8 py-6 text-lg font-medium group"
            asChild
          >
            <Link to="/services">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
