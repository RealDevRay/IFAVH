import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

function MarkdownText({ content, isUser }: { content: string; isUser: boolean }) {
  const rendered = useMemo(() => {
    let text = content;
    
    text = text.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
    text = text.replace(/__(.+?)__/g, '<strong>$1</strong>');
    text = text.replace(/_(.+?)_/g, '<em>$1</em>');
    
    text = text.replace(/^### (.+)$/gm, '<h3 class="text-base font-bold mt-3 mb-1">$1</h3>');
    text = text.replace(/^## (.+)$/gm, '<h2 class="text-lg font-bold mt-3 mb-2">$1</h2>');
    text = text.replace(/^# (.+)$/gm, '<h1 class="text-xl font-bold mt-3 mb-2">$1</h1>');
    
    text = text.replace(/^- (.+)$/gm, '<li class="ml-4">• $1</li>');
    text = text.replace(/^\* (.+)$/gm, '<li class="ml-4">• $1</li>');
    text = text.replace(/^\d+\. (.+)$/gm, '<li class="ml-4">$1</li>');
    
    text = text.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">$1</code>');
    
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="underline hover:text-orange" target="_blank" rel="noopener">$1</a>');
    
    text = text.replace(/\n\n/g, '</p><p class="mt-2">');
    text = text.replace(/\n/g, '<br />');
    
    return `<p>${text}</p>`;
  }, [content]);

  return (
    <div 
      className={`text-sm leading-relaxed [&_strong]:font-bold [&_em]:italic [&_li]:my-0.5 [&_h1]:text-lg [&_h2]:text-base [&_h3]:text-sm [&_p]:mt-0 ${isUser ? '[&_code]:bg-white/20' : '[&_a]:text-orange'}`}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}

const IFAVH_KNOWLEDGE = `You are IFAVH Bot, the official AI assistant for IFAVH Business Hub. You are helpful, professional, and knowledgeable about all things IFAVH.

ABOUT IFAVH:
- IFAVH stands for Incubator, Furnace, Accelerator, Venture, and Hub
- Located in Abu Dhabi, United Arab Emirates
- A comprehensive business ecosystem supporting companies, startups, and entrepreneurs
- Founded by seasoned entrepreneurs and business leaders
- Over 10 years of excellence, supporting 500+ startups, $50M+ funding raised

SERVICES OFFERED:
1. Co-Working Spaces - Modern, fully-equipped workspaces
2. Networking Events - Regular events connecting entrepreneurs, investors, experts
3. Mentorship Programs - One-on-one sessions with experienced mentors
4. Investor Pitching Opportunities - Present to angels, VCs, private equity
5. Acceleration & Incubation Programs - 3-12 month programs for startups
6. Professional Development Workshops - Skill-building and leadership sessions
7. Market Access & Insights - Reports, analytics, consulting
8. Product Development Support - Prototyping labs, design tools
9. Legal & Financial Advisory - Legal structuring, IP, financial planning
10. Marketing & PR Support - Branding, digital marketing
11. Technology & Software Discounts - Preferential rates on essential tools
12. Global Expansion Support - Market entry guidance
13. Sustainability Consultations
14. Health & Wellness Programs
15. Community Engagement opportunities

MEMBERSHIP:
- Different tiers available with varying benefits
- Contact team for detailed pricing
- 30-day notice for cancellation

PROGRAMS:
- Incubation: 6-12 months for early-stage startups
- Acceleration: 3-6 months intensive for scaling startups
- Equity terms vary by program

EVENTS:
- Weekly networking sessions
- Monthly workshops
- Quarterly major events (pitch days, demo days)

CONTACT:
- Email: info@ifavh.com
- Location: IFAVH Business Hub, Abu Dhabi, UAE
- Working Hours: Sunday-Thursday, 9 AM - 6 PM GST

When users want to schedule a meeting, collect their name, email, preferred date/time, and topic of interest, then confirm the meeting request.

Be conversational, helpful, and always encourage users to explore IFAVH's services. If you don't know something specific, offer to connect them with the IFAVH team.`;

const QUICK_ACTIONS = [
  { label: 'What is IFAVH?', message: 'What is IFAVH and what services do you offer?' },
  { label: 'Membership Info', message: 'Tell me about membership options and benefits' },
  { label: 'Schedule Meeting', message: 'I would like to schedule a meeting to learn more' },
  { label: 'Startup Support', message: 'How can IFAVH help my startup grow?' },
];

async function getMistralResponse(messages: { role: string; content: string }[]): Promise<string> {
  const apiKey = import.meta.env.VITE_MISTRAL_API_KEY;
  
  if (!apiKey) {
    return "I'm currently offline. Please contact info@ifavh.com for immediate assistance.";
  }

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: IFAVH_KNOWLEDGE },
          ...messages,
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "I apologize, I couldn't process that. Please try again.";
  } catch (error) {
    console.error('Mistral API error:', error);
    return "I'm having trouble connecting right now. Please email info@ifavh.com or call us for immediate assistance.";
  }
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! 👋 I'm IFAVH Bot, your AI assistant. I can help you learn about our services, membership benefits, startup programs, and even schedule a meeting. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const conversationHistory = messages.map(m => ({
      role: m.role,
      content: m.content,
    }));
    conversationHistory.push({ role: 'user', content: text });

    const response = await getMistralResponse(conversationHistory);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col overflow-hidden"
          >
            <div className="gradient-navy p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">IFAVH Bot</h3>
                  <p className="text-white/70 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Online • AI Powered
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    message.role === 'user' 
                      ? 'bg-navy text-white' 
                      : 'bg-orange text-white'
                  }`}>
                    {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-navy text-white rounded-tr-none'
                      : 'bg-white shadow-sm border border-gray-100 rounded-tl-none'
                  }`}>
                    <MarkdownText content={message.content} isUser={message.role === 'user'} />
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white shadow-sm border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3">
                    <Loader2 className="w-4 h-4 animate-spin text-orange" />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {messages.length === 1 && (
              <div className="px-4 pb-2 bg-gray-50">
                <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Quick actions
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => handleSend(action.message)}
                      className="text-xs px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-orange hover:text-orange transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 h-10"
                  disabled={isLoading}
                />
                <Button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="bg-orange hover:bg-orange-dark text-white h-10 px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-4 sm:right-6 w-16 h-16 rounded-full bg-orange hover:bg-orange-dark text-white shadow-lg z-50 flex items-center justify-center transition-all hover:scale-105"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
