import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    category: 'General',
    questions: [
      {
        question: 'What is IFAVH?',
        answer: 'IFAVH stands for Incubator, Furnace, Accelerator, Venture, and Hub. We are a comprehensive business ecosystem based in Abu Dhabi that supports companies, startups, and entrepreneurs at every stage of their journey, from ideation to IPO.',
      },
      {
        question: 'Who can join IFAVH?',
        answer: 'IFAVH is open to aspiring entrepreneurs, early-stage startups, scaling businesses, and established companies looking for growth opportunities. We welcome applicants from all industries and backgrounds.',
      },
      {
        question: 'Where is IFAVH located?',
        answer: 'Our main hub is located in Abu Dhabi, United Arab Emirates. We also have partnerships and satellite locations in various regions to support our global community.',
      },
    ],
  },
  {
    category: 'Membership',
    questions: [
      {
        question: 'How do I become a member?',
        answer: 'You can apply for membership through our website by filling out the application form. Our team will review your application and schedule an interview to understand your business needs and goals.',
      },
      {
        question: 'What are the membership benefits?',
        answer: 'Members enjoy access to co-working spaces, mentorship programs, networking events, investor pitching opportunities, workshops, and exclusive discounts on software and services. Visit our Membership Benefits page for complete details.',
      },
      {
        question: 'Is there a membership fee?',
        answer: 'Yes, we offer different membership tiers with varying benefits and pricing. Contact our team for detailed information about membership packages and pricing.',
      },
      {
        question: 'Can I cancel my membership?',
        answer: 'Yes, you can cancel your membership with a 30-day notice. Please refer to our terms and conditions for complete details on cancellation policies.',
      },
    ],
  },
  {
    category: 'Services',
    questions: [
      {
        question: 'What services does IFAVH offer?',
        answer: 'We offer a comprehensive range of services including co-working spaces, mentorship programs, acceleration and incubation programs, legal and financial advisory, marketing support, technology discounts, and global expansion support.',
      },
      {
        question: 'How can I access mentorship?',
        answer: 'Members can access mentorship through our mentorship matching program. We connect you with experienced mentors based on your industry, stage, and specific needs.',
      },
      {
        question: 'Do you help with fundraising?',
        answer: 'Yes, we offer investor pitching opportunities, fundraising strategy consulting, and connections to our network of angel investors and venture capitalists.',
      },
      {
        question: 'Can non-members use IFAVH services?',
        answer: 'Some services like events and workshops are open to non-members. However, core services like mentorship and co-working spaces are exclusive to members.',
      },
    ],
  },
  {
    category: 'Programs',
    questions: [
      {
        question: 'What is the difference between incubation and acceleration?',
        answer: 'Incubation programs are designed for early-stage startups focusing on idea validation and product development. Acceleration programs are for more mature startups ready to scale rapidly with intensive support over a shorter period.',
      },
      {
        question: 'How long are the programs?',
        answer: 'Our incubation programs typically run for 6-12 months, while acceleration programs are usually 3-6 months intensive programs.',
      },
      {
        question: 'Do you take equity in participating companies?',
        answer: 'Equity terms vary by program. Some programs may require equity participation while others are fee-based. Details are provided during the application process.',
      },
    ],
  },
  {
    category: 'Events',
    questions: [
      {
        question: 'How often do you host events?',
        answer: 'We host events regularly throughout the year, including weekly networking sessions, monthly workshops, and quarterly major events like pitch days and demo days.',
      },
      {
        question: 'Are events open to the public?',
        answer: 'Some events are open to the public while others are members-only. Check the event details on our Events page for specific information.',
      },
      {
        question: 'How can I speak at an IFAVH event?',
        answer: 'We welcome industry experts and successful entrepreneurs to share their knowledge. Contact our events team with your proposal and credentials.',
      },
    ],
  },
  {
    category: 'Contact',
    questions: [
      {
        question: 'How can I contact IFAVH?',
        answer: 'You can reach us through our Contact Us page, email us at info@ifavh.com, or call our main office. Our team is available Sunday through Thursday, 9 AM to 6 PM GST.',
      },
      {
        question: 'Can I visit the IFAVH hub?',
        answer: 'Yes, we welcome visitors. Please schedule a tour through our website or contact our reception to arrange a visit.',
      },
    ],
  },
];

export default function FAQ() {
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
              FAQ
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Find answers to common questions about IFAVH, our services, membership, and programs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <h2 className="text-2xl font-heading font-semibold text-navy mb-6">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`${category.category}-${faqIndex}`}
                      className="border border-gray-200 rounded-xl px-6 data-[state=open]:border-orange/30"
                    >
                      <AccordionTrigger className="text-left font-medium text-navy hover:text-orange hover:no-underline py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-sky-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-heading font-bold text-navy mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Can't find the answer you're looking for? Please contact our friendly team.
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
