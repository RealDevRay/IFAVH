import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const events = [
  {
    id: 1,
    title: 'Startup Networking Night',
    description: 'Connect with fellow entrepreneurs, investors, and industry experts in an informal setting. Great opportunities for partnerships and collaborations.',
    date: 'March 15, 2026',
    time: '6:00 PM - 9:00 PM',
    location: 'IFAVH Main Hub, Abu Dhabi',
    attendees: 120,
    category: 'Networking',
    status: 'upcoming',
    image: 'networking',
  },
  {
    id: 2,
    title: 'Investor Pitch Day',
    description: 'Present your startup to a panel of angel investors and venture capitalists. Get valuable feedback and potential funding opportunities.',
    date: 'March 28, 2026',
    time: '10:00 AM - 4:00 PM',
    location: 'IFAVH Conference Center',
    attendees: 50,
    category: 'Pitching',
    status: 'upcoming',
    image: 'pitching',
  },
  {
    id: 3,
    title: 'Leadership Workshop Series',
    description: 'A comprehensive workshop on effective leadership strategies, team management, and building a strong company culture.',
    date: 'April 5, 2026',
    time: '9:00 AM - 5:00 PM',
    location: 'IFAVH Training Room',
    attendees: 30,
    category: 'Workshop',
    status: 'upcoming',
    image: 'workshop',
  },
  {
    id: 4,
    title: 'Tech Startup Demo Day',
    description: 'Showcase your tech product or service to potential customers, partners, and investors. Demo slots available for IFAVH members.',
    date: 'April 18, 2026',
    time: '2:00 PM - 6:00 PM',
    location: 'IFAVH Innovation Lab',
    attendees: 80,
    category: 'Demo',
    status: 'upcoming',
    image: 'demo',
  },
  {
    id: 5,
    title: 'Women in Entrepreneurship',
    description: 'A special event celebrating and supporting women entrepreneurs. Features keynote speakers, panel discussions, and networking.',
    date: 'May 8, 2026',
    time: '5:00 PM - 8:00 PM',
    location: 'IFAVH Main Hub',
    attendees: 150,
    category: 'Networking',
    status: 'upcoming',
    image: 'women',
  },
  {
    id: 6,
    title: 'Fundraising Masterclass',
    description: 'Learn the art of raising capital from industry experts. Covering everything from pitch decks to term sheet negotiations.',
    date: 'May 22, 2026',
    time: '10:00 AM - 3:00 PM',
    location: 'IFAVH Conference Center',
    attendees: 40,
    category: 'Workshop',
    status: 'upcoming',
    image: 'masterclass',
  },
];

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'Networking': 'bg-teal/10 text-teal',
    'Pitching': 'bg-orange/10 text-orange',
    'Workshop': 'bg-navy/10 text-navy',
    'Demo': 'bg-purple-100 text-purple-700',
    'Women': 'bg-pink-100 text-pink-700',
    'Masterclass': 'bg-green-100 text-green-700',
  };
  return colors[category] || 'bg-gray-100 text-gray-700';
};

export default function Events() {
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
              Events
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy mb-6">
              Upcoming Events
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join our events to network, learn, and grow your business. From workshops to 
              pitching sessions, there's something for every entrepreneur.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Event Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-navy to-navy-dark relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Calendar className="w-16 h-16 text-white/30" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className={getCategoryColor(event.category)}>
                      {event.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-sm font-semibold text-navy">{event.date}</div>
                  </div>
                </div>

                {/* Event Content */}
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-navy mb-3 group-hover:text-orange transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      {event.attendees} attending
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-navy text-navy hover:bg-navy hover:text-white group/btn"
                  >
                    Register Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Section */}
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
              Past Events
            </h2>
            <p className="text-gray-600">
              Check out what we've been up to
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Annual Startup Summit 2025', attendees: 300 },
              { title: 'Fintech Innovation Forum', attendees: 180 },
              { title: 'E-commerce Workshop Series', attendees: 90 },
            ].map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-semibold text-navy mb-2">{event.title}</h3>
                <p className="text-sm text-gray-500">{event.attendees} attendees</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
