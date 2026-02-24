import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Al-Rashid',
    role: 'CEO, TechVentures',
    image: null,
    content: 'IFAVH transformed our startup journey. The mentorship and networking opportunities helped us secure our Series A funding within 6 months of joining. The community here is unparalleled.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Founder, EcoSolutions',
    image: null,
    content: 'The resources and support at IFAVH are exceptional. From legal advisory to market insights, they provided everything we needed to scale our sustainable technology business globally.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Mohammed Hassan',
    role: 'CTO, FinFlow',
    image: null,
    content: 'Being part of IFAVH gave us access to cutting-edge technology partnerships and expert guidance. Our fintech startup grew 300% in the first year thanks to their acceleration program.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Fatima Al-Zahra',
    role: 'Founder, HealthTech Arabia',
    image: null,
    content: 'The investor pitching events at IFAVH connected us with the right partners. Their preparation and coaching made all the difference in our successful funding round.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-navy/10 rounded-full text-navy text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            What Our Members Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from entrepreneurs who transformed their vision into reality with IFAVH
          </p>
        </motion.div>

        <div className="relative">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-orange/20" />
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center text-white text-xl font-bold">
                    {testimonials[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-navy">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-orange fill-orange" />
                  ))}
                </div>

                <p className="text-lg text-gray-700 leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'bg-orange w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
