import { motion } from 'framer-motion';
import { Eye, Globe } from 'lucide-react';

export default function Vision() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src="/images/Boardroom.webp" 
                  alt="Vision for the future" 
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-white text-2xl font-heading font-bold">
                    Shaping the Future of Entrepreneurship
                  </div>
                </div>
              </div>
              
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="absolute -bottom-6 -right-4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center">
                    <Globe className="w-6 h-6 text-orange" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-navy">50+</div>
                    <div className="text-xs text-gray-500">Events Yearly</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-6">
              <Eye className="w-4 h-4" />
              Looking Ahead
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-6">
              Our Vision
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              To be recognized as the global leader in nurturing entrepreneurial talent and 
              transforming innovative ideas into successful businesses that contribute to 
              economic growth and social progress.
            </p>

            <div className="space-y-4">
              {[
                'Building a global network of innovative entrepreneurs',
                'Creating sustainable business ecosystems worldwide',
                'Driving economic growth through technology and innovation',
                'Empowering the next generation of business leaders',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-orange rounded-full shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
