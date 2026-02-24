import { motion } from 'framer-motion';

const partners = [
  { name: 'Abu Dhabi Investment Office', category: 'Government' },
  { name: 'Emirates Development Bank', category: 'Finance' },
  { name: 'Microsoft for Startups', category: 'Technology' },
  { name: 'Amazon Web Services', category: 'Technology' },
  { name: 'PwC Middle East', category: 'Consulting' },
  { name: 'Deloitte', category: 'Consulting' },
  { name: 'HSBC Middle East', category: 'Finance' },
  { name: 'Abu Dhabi Global Market', category: 'Finance' },
];

export default function Partners() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-orange/10 rounded-full text-orange text-sm font-medium mb-4">
            Trusted Partners
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            Our Strategic Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Collaborating with leading organizations to provide the best resources for our members
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-gray-50 hover:bg-sky-light rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-md border border-gray-100 hover:border-navy/20 h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                  <span className="text-2xl font-bold text-navy">
                    {partner.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-semibold text-navy text-sm mb-1 group-hover:text-orange transition-colors">
                  {partner.name}
                </h3>
                <span className="text-xs text-gray-500">
                  {partner.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 text-sm">
            Interested in partnering with IFAVH?{' '}
            <a href="/contact" className="text-orange hover:text-orange-dark font-medium">
              Contact us
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
