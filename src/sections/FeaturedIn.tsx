import { motion } from 'framer-motion';

const mediaImages = [
  { src: '/images/Launch.webp', alt: 'Startup Launch', title: 'Startup Launches' },
  { src: '/images/Investors.webp', alt: 'Investors Meeting', title: 'Investor Connections' },
];

export default function FeaturedIn() {
  return (
    <section className="py-16 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-orange text-sm font-medium mb-4">
            In The Media
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Where Ideas Meet Opportunity
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {mediaImages.map((item, index) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-48 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-xl font-heading font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
