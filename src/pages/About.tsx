import { motion } from 'framer-motion';
import { Building2, Users, Target, Rocket, Award, Globe } from 'lucide-react';

const milestones = [
  {
    year: '2014',
    title: 'Foundation',
    description: 'IFAVH was founded with a vision to create a nurturing environment for entrepreneurs.',
  },
  {
    year: '2017',
    title: 'Expansion',
    description: 'Expanded our services to include acceleration and incubation programs.',
  },
  {
    year: '2020',
    title: 'Global Reach',
    description: 'Reached entrepreneurs from over 25 countries worldwide.',
  },
  {
    year: '2024',
    title: 'Industry Leader',
    description: 'Recognized as a leading business hub in the Middle East region.',
  },
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, setting high standards for ourselves and our community.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We believe in the power of working together, fostering partnerships that drive mutual success.',
  },
  {
    icon: Rocket,
    title: 'Innovation',
    description: 'We embrace new ideas and technologies, constantly evolving to stay ahead of the curve.',
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We operate with honesty and transparency, building trust with our community and partners.',
  },
  {
    icon: Globe,
    title: 'Inclusivity',
    description: 'We welcome entrepreneurs from all backgrounds, creating a diverse and vibrant community.',
  },
  {
    icon: Building2,
    title: 'Sustainability',
    description: 'We promote sustainable business practices that benefit both people and the planet.',
  },
];

export default function About() {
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
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy mb-6">
              Building the Future of Entrepreneurship
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded by a group of seasoned entrepreneurs and business leaders passionate about 
              fostering innovation, IFAVH began as a vision to create a nurturing environment for 
              companies, startups and entrepreneurs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Today, we stand as a testament to what can be achieved when brilliant minds are given 
              the space to grow and the tools to succeed. IFAVH offers a comprehensive suite of services 
              designed to guide startups from ideation to IPO.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Our state-of-the-art co-working spaces, cutting-edge incubation and acceleration programs, 
              and access to venture funding are just the beginning. We provide personalized mentorship, 
              strategic business services, and a global network of industry leaders, investors, and fellow 
              entrepreneurs.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              At IFAVH, your potential is limitless. Whether you're an aspiring entrepreneur with a 
              groundbreaking idea or a startup ready to scale, we invite you to join our community. 
              Together, we can turn your vision into reality.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-navy font-medium leading-relaxed"
            >
              Discover how IFAVH can ignite your innovation and accelerate your success. Welcome to 
              the future of entrepreneurship.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Key milestones in our mission to empower entrepreneurs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl font-bold text-orange mb-2">{milestone.year}</div>
                <h3 className="text-xl font-heading font-semibold text-navy mb-2">
                  {milestone.title}
                </h3>
                <p className="text-gray-600 text-sm">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-sky-light rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-navy/10 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-navy" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-navy mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
