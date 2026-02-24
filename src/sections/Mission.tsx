import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Rocket } from 'lucide-react';

const features = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Fostering creative solutions and breakthrough ideas',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building a network of entrepreneurs and mentors',
  },
  {
    icon: Rocket,
    title: 'Growth',
    description: 'Accelerating business development and scaling',
  },
];

export default function Mission() {
  return (
    <section id="mission" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal/10 rounded-full text-teal-dark text-sm font-medium mb-6">
              <Target className="w-4 h-4" />
              Our Purpose
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-6">
              Our Mission
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our mission is to empower companies, startups and entrepreneurs by providing them 
              with an unparalleled ecosystem of resources, mentorship, and networking opportunities. 
              We believe in the power of innovation to change the world, and our goal is to make 
              that power accessible to every entrepreneur with a vision and a dream.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative bg-white rounded-3xl p-4 shadow-xl overflow-visible">
              {/* Main Image */}
              <img 
                src="/images/Whiteboard.webp" 
                alt="Collaboration" 
                className="w-full h-64 sm:h-80 object-cover rounded-2xl"
              />
              
              {/* Stats Overlay - positioned over the image */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-2 sm:p-3 shadow-lg text-center">
                  <div className="text-xl sm:text-2xl font-bold text-orange">10+</div>
                  <div className="text-xs text-gray-600">Years</div>
                </div>
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-2 sm:p-3 shadow-lg text-center">
                  <div className="text-xl sm:text-2xl font-bold text-navy">25+</div>
                  <div className="text-xs text-gray-600">Countries</div>
                </div>
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-2 sm:p-3 shadow-lg text-center">
                  <div className="text-xl sm:text-2xl font-bold text-teal">500+</div>
                  <div className="text-xs text-gray-600">Startups</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
