import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Loader2, ArrowRight, RefreshCw, Sparkles, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { getMistralResponse } from '@/lib/ai-service';
import { cleanMarkdown } from '@/lib/markdown';

const MENTOR_AREAS = [
  'Product Development',
  'Sales & Marketing',
  'Fundraising & Finance',
  'Technology & Engineering',
  'Operations & Scaling',
  'Legal & Compliance',
  'Human Resources',
  'Strategy & Growth',
];

const INDUSTRIES = [
  'Technology / SaaS',
  'FinTech',
  'HealthTech',
  'E-commerce',
  'EdTech',
  'CleanTech / Sustainability',
  'FoodTech',
  'Other',
];

const SYSTEM_PROMPT = `You are an AI Founder-Mentor Matchmaker at IFAVH Business Hub. Match founders with ideal mentors based on their needs.

Provide your response in this EXACT format:

## Top Mentor Recommendations:

### 1. [Mentor Name/Profile]
**Expertise:** [Area of expertise]
**Why Match:** [2-3 sentences on why this mentor is ideal]
**Focus Areas:** [Specific topics they can help with]

### 2. [Mentor Name/Profile]
**Expertise:** [Area of expertise]
**Why Match:** [2-3 sentences]
**Focus Areas:** [Specific topics]

### 3. [Mentor Name/Profile]
**Expertise:** [Area of expertise]
**Why Match:** [2-3 sentences]
**Focus Areas:** [Specific topics]

## Matching Rationale:
[Explain the overall matching strategy in 2-3 sentences]

## Next Steps:
1. [Action 1]
2. [Action 2]
3. [Action 3]

Create realistic mentor profiles that would genuinely help someone in this situation.`;

interface MentorMatch {
  name: string;
  expertise: string;
  whyMatch: string;
  focusAreas: string[];
}

interface MatchResult {
  mentors: MentorMatch[];
  rationale: string;
  nextSteps: string[];
}

function parseResponse(response: string): MatchResult {
  const mentorMatches: MentorMatch[] = [];
  const lines = response.split('\n');
  
  let currentMentor: Partial<MentorMatch> = {};
  let currentField = '';
  
  for (const line of lines) {
    if (line.match(/^###\s*\d+\./)) {
      if (currentMentor.name) {
        mentorMatches.push(currentMentor as MentorMatch);
      }
      currentMentor = { name: line.replace(/^###\s*\d+\.\s*/, '').trim(), focusAreas: [] };
      currentField = '';
    } else if (line.toLowerCase().includes('expertise')) {
      currentField = 'expertise';
      const match = line.match(/:\s*(.+)/);
      if (match) currentMentor.expertise = match[1].trim();
    } else if (line.toLowerCase().includes('why match')) {
      currentField = 'whyMatch';
      const match = line.match(/:\s*(.+)/);
      if (match) currentMentor.whyMatch = match[1].trim();
    } else if (line.toLowerCase().includes('focus areas')) {
      currentField = 'focusAreas';
      const match = line.match(/:\s*(.+)/);
      if (match) {
        currentMentor.focusAreas = match[1].split(/[,•]/).map((s) => s.trim()).filter(Boolean);
      }
    } else if (currentField === 'whyMatch' && line.trim() && !line.startsWith('**')) {
      currentMentor.whyMatch = (currentMentor.whyMatch || '') + ' ' + line.trim();
    } else if (currentField === 'expertise' && line.trim() && !line.startsWith('**')) {
      currentMentor.expertise = (currentMentor.expertise || '') + ' ' + line.trim();
    }
  }
  
  if (currentMentor.name) {
    mentorMatches.push(currentMentor as MentorMatch);
  }

  let rationale = '';
  let inRationale = false;
  for (const line of lines) {
    if (line.toLowerCase().includes('matching rationale')) {
      inRationale = true;
      continue;
    }
    if (inRationale) {
      if (line.match(/^#{1,3}\s+/) || line.toLowerCase().includes('next steps')) {
        break;
      }
      if (line.trim()) {
        rationale += line.trim() + ' ';
      }
    }
  }

  const nextSteps: string[] = [];
  let inSteps = false;
  for (const line of lines) {
    if (line.toLowerCase().includes('next steps')) {
      inSteps = true;
      continue;
    }
    if (inSteps) {
      if (line.match(/^#{1,3}\s+/)) {
        break;
      }
      const trimmed = line.replace(/^\d+\.\s*/, '').trim();
      if (trimmed) {
        nextSteps.push(trimmed);
      }
    }
  }

  return { mentors: mentorMatches.slice(0, 3), rationale: rationale.trim(), nextSteps };
}

export default function MentorMatchmaker() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    startupName: '',
    industry: '',
    stage: '',
    challenges: '',
    neededHelp: [] as string[],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleHelp = (area: string) => {
    setFormData((prev) => ({
      ...prev,
      neededHelp: prev.neededHelp.includes(area)
        ? prev.neededHelp.filter((h) => h !== area)
        : [...prev.neededHelp, area],
    }));
  };

  const handleMatch = async () => {
    if (!formData.name || !formData.email || !formData.challenges) {
      return;
    }

    setIsLoading(true);

    const userMessage = `
Founder: ${formData.name}
Email: ${formData.email}
Startup: ${formData.startupName || 'Not specified'}
Industry: ${formData.industry || 'Not specified'}
Stage: ${formData.stage || 'Not specified'}
Main Challenges: ${formData.challenges}
Areas Needing Help: ${formData.neededHelp.join(', ') || 'Not specified'}

Please recommend the best mentors from IFAVH's network for this founder.
    `.trim();

    const response = await getMistralResponse(SYSTEM_PROMPT, userMessage, 1200);
    const parsed = parseResponse(response);
    setResult(parsed);
    setIsLoading(false);
  };

  const reset = () => {
    setFormData({
      name: '',
      email: '',
      startupName: '',
      industry: '',
      stage: '',
      challenges: '',
      neededHelp: [],
    });
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium mb-4">
          <UserCheck className="w-4 h-4" />
          AI-Powered Matching
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mb-3">
          Founder-Mentor Matchmaker
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Tell us about your startup challenges and get matched with experienced mentors 
          from IFAVH's network who can help you succeed.
        </p>
      </div>

      {!result ? (
        <Card className="border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startupName">Startup Name</Label>
                <Input
                  id="startupName"
                  name="startupName"
                  value={formData.startupName}
                  onChange={handleChange}
                  placeholder="Your company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stage">Startup Stage</Label>
                <Input
                  id="stage"
                  name="stage"
                  value={formData.stage}
                  onChange={handleChange}
                  placeholder="e.g., Idea, MVP, Growth"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Industry *</Label>
                <div className="flex flex-wrap gap-2">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, industry: ind }))}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        formData.industry === ind
                          ? 'bg-navy text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>What do you need help with?</Label>
                <div className="flex flex-wrap gap-2">
                  {MENTOR_AREAS.map((area) => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleHelp(area)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        formData.neededHelp.includes(area)
                          ? 'bg-orange text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="challenges">Describe Your Main Challenges *</Label>
                <textarea
                  id="challenges"
                  name="challenges"
                  value={formData.challenges}
                  onChange={handleChange}
                  placeholder="What are the biggest challenges you're facing? What specific advice do you need?"
                  className="min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <Button
              onClick={handleMatch}
              disabled={isLoading}
              className="w-full bg-navy hover:bg-navy-dark text-white h-12"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Finding perfect mentors...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Find My Mentors
                </span>
              )}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card className="border border-gray-200 shadow-lg">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-heading font-bold text-navy">
                  Your Mentor Matches
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  {cleanMarkdown(result.rationale)}
                </p>
              </div>

              <div className="space-y-4">
                {result.mentors.map((mentor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-navy">{cleanMarkdown(mentor.name)}</h4>
                        <p className="text-sm text-orange font-medium">{cleanMarkdown(mentor.expertise)}</p>
                        <p className="text-sm text-gray-600 mt-1">{cleanMarkdown(mentor.whyMatch)}</p>
                        {mentor.focusAreas.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {mentor.focusAreas.slice(0, 4).map((area, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 bg-white border border-gray-200 rounded text-xs text-gray-600"
                              >
                                {cleanMarkdown(area)}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {result.nextSteps.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-navy mb-3">Next Steps</h4>
                  <ol className="space-y-2">
                    {result.nextSteps.map((step, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs shrink-0">
                          {i + 1}
                        </span>
                        {cleanMarkdown(step)}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={reset}
              variant="outline"
              className="flex-1 border-navy text-navy hover:bg-navy hover:text-white"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Find New Mentors
            </Button>
            <Button
              asChild
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
            >
              <a href="/contact">
                Request Introduction
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
