import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Loader2, ArrowRight, RefreshCw, Target, CheckCircle, Clock, DollarSign, Users, FileText, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { getMistralResponse } from '@/lib/ai-service';
import { cleanMarkdown } from '@/lib/markdown';

const CRITERIA = [
  { id: 'team', label: 'Team & Founders', icon: Users, weight: 25 },
  { id: 'traction', label: 'Traction & Metrics', icon: TrendingUp, weight: 20 },
  { id: 'market', label: 'Market Size', icon: BarChart3, weight: 20 },
  { id: 'product', label: 'Product/MVP', icon: Target, weight: 15 },
  { id: 'business', label: 'Business Model', icon: DollarSign, weight: 10 },
  { id: 'pitch', label: 'Pitch & Documentation', icon: FileText, weight: 10 },
];

const SYSTEM_PROMPT = `You are an AI Investor Readiness Scorecard Expert. Evaluate startups on investor readiness criteria.

Provide your response in this EXACT format:

## Overall Score: [X]%

## Criteria Breakdown:
### Team & Founders: [X]% - [Brief comment]
### Traction & Metrics: [X]% - [Brief comment]
### Market Size: [X]% - [Brief comment]
### Product/MVP: [X]% - [Brief comment]
### Business Model: [X]% - [Brief comment]
### Pitch & Documentation: [X]% - [Brief comment]

## Key Strengths:
- [Point 1]
- [Point 2]

## Critical Gaps:
- [Point 1]
- [Point 2]

## Investor Readiness Verdict: [Ready / Almost Ready / Needs Work]

## Recommendations:
1. [Action 1]
2. [Action 2]
3. [Action 3]

Be honest and specific.`;

interface ScoreResult {
  overallScore: number;
  criteria: { id: string; label: string; score: number; comment: string }[];
  strengths: string[];
  gaps: string[];
  verdict: string;
  recommendations: string[];
}

function parseResponse(response: string): ScoreResult {
  const overallMatch = response.match(/Overall Score:\s*(\d+)%/);
  const overallScore = overallMatch ? parseInt(overallMatch[1]) : 0;

  const criteria: { id: string; label: string; score: number; comment: string }[] = [];
  const lines = response.split('\n');
  
  for (const c of CRITERIA) {
    for (const line of lines) {
      if (line.toLowerCase().includes(c.label.toLowerCase())) {
        const scoreMatch = line.match(/(\d+)%/);
        const commentMatch = line.match(/%\s*-\s*(.+)/);
        if (scoreMatch) {
          criteria.push({
            id: c.id,
            label: c.label,
            score: parseInt(scoreMatch[1]),
            comment: commentMatch ? commentMatch[1].trim() : '',
          });
        }
        break;
      }
    }
  }

  const strengths: string[] = [];
  let inStrengths = false;
  for (const line of lines) {
    if (line.toLowerCase().includes('key strengths')) {
      inStrengths = true;
      continue;
    }
    if (inStrengths) {
      if (line.match(/^#{1,3}\s+/) || line.toLowerCase().includes('critical gaps')) {
        break;
      }
      const trimmed = line.replace(/^[-*•]\s*/, '').trim();
      if (trimmed) {
        strengths.push(trimmed);
      }
    }
  }

  const gaps: string[] = [];
  let inGaps = false;
  for (const line of lines) {
    if (line.toLowerCase().includes('critical gaps')) {
      inGaps = true;
      continue;
    }
    if (inGaps) {
      if (line.match(/^#{1,3}\s+/) || line.toLowerCase().includes('verdict')) {
        break;
      }
      const trimmed = line.replace(/^[-*•]\s*/, '').trim();
      if (trimmed) {
        gaps.push(trimmed);
      }
    }
  }

  let verdict = 'Needs Assessment';
  for (const line of lines) {
    if (line.toLowerCase().includes('verdict')) {
      const match = line.match(/Verdict:\s*(.+)/i);
      if (match) {
        verdict = match[1].trim();
      }
      break;
    }
  }

  const recommendations: string[] = [];
  let inRecs = false;
  for (const line of lines) {
    if (line.toLowerCase().includes('recommendations')) {
      inRecs = true;
      continue;
    }
    if (inRecs) {
      if (line.match(/^#{1,3}\s+/)) {
        break;
      }
      const trimmed = line.replace(/^\d+\.\s*/, '').trim();
      if (trimmed) {
        recommendations.push(trimmed);
      }
    }
  }

  return { overallScore, criteria, strengths, gaps, verdict, recommendations };
}

export default function InvestorScorecard() {
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    revenue: '',
    users: '',
    funding: '',
    description: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAnalyze = async () => {
    if (!formData.description.trim()) {
      return;
    }

    setIsLoading(true);

    const userMessage = `
Company: ${formData.companyName || 'Not specified'}
Industry: ${formData.industry || 'Not specified'}
Monthly Revenue: ${formData.revenue || 'Not specified'}
Users/Customers: ${formData.users || 'Not specified'}
Previous Funding: ${formData.funding || 'None'}

Business Description:
${formData.description}

Please evaluate this startup's investor readiness.
    `.trim();

    const response = await getMistralResponse(SYSTEM_PROMPT, userMessage, 1000);
    const parsed = parseResponse(response);
    setResult(parsed);
    setIsLoading(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-orange-500';
    return 'text-red-500';
  };

  const getScoreBar = (score: number) => {
    if (score >= 70) return 'bg-green-500';
    if (score >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const reset = () => {
    setFormData({
      companyName: '',
      industry: '',
      revenue: '',
      users: '',
      funding: '',
      description: '',
    });
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal/10 rounded-full text-teal text-sm font-medium mb-4">
          <TrendingUp className="w-4 h-4" />
          Investor Assessment
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mb-3">
          Investor-Ready Scorecard
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Evaluate your startup's readiness for investment. Get detailed feedback on what 
          makes you attractive to investors and what needs improvement.
        </p>
      </div>

      {!result ? (
        <Card className="border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Your startup name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="e.g., SaaS, FinTech"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="revenue">Monthly Revenue (USD)</Label>
                <Input
                  id="revenue"
                  name="revenue"
                  value={formData.revenue}
                  onChange={handleChange}
                  placeholder="e.g., $10,000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="users">Active Users/Customers</Label>
                <Input
                  id="users"
                  name="users"
                  value={formData.users}
                  onChange={handleChange}
                  placeholder="e.g., 500"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="funding">Previous Funding Raised</Label>
                <Input
                  id="funding"
                  name="funding"
                  value={formData.funding}
                  onChange={handleChange}
                  placeholder="e.g., $500K Seed, Bootstrapped"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="description">Business Description *</Label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your startup: What problem do you solve? How do you make money? What's your competitive advantage?"
                  className="min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="w-full bg-navy hover:bg-navy-dark text-white h-12"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing investor readiness...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Check Investor Readiness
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
          <Card className="border border-gray-200 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-navy to-navy-dark p-8 text-center text-white">
              <div className="text-sm opacity-80 mb-2">Investor Readiness Score</div>
              <div className={`text-6xl font-bold ${getScoreColor(result.overallScore)}`}>
                {result.overallScore}%
              </div>
              <div className="mt-2 inline-block px-4 py-1 bg-white/20 rounded-full text-sm">
                {result.verdict}
              </div>
            </div>
            <CardContent className="p-6">
              <div className="space-y-4 mb-6">
                {result.criteria.map((c) => (
                  <div key={c.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-navy">{c.label}</span>
                      <span className={getScoreColor(c.score)}>{c.score}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getScoreBar(c.score)} transition-all`}
                        style={{ width: `${c.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                <div>
                  <h4 className="font-semibold text-navy mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Key Strengths
                  </h4>
                  <ul className="space-y-2">
                    {result.strengths.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-green-500 mt-1">•</span>
                        {cleanMarkdown(item)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-navy mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-500" />
                    Critical Gaps
                  </h4>
                  <ul className="space-y-2">
                    {result.gaps.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-orange-500 mt-1">•</span>
                        {cleanMarkdown(item)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {result.recommendations.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-navy mb-3">Recommendations</h4>
                  <ol className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="w-5 h-5 bg-navy text-white rounded-full flex items-center justify-center text-xs shrink-0">
                          {i + 1}
                        </span>
                        {cleanMarkdown(rec)}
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
              Evaluate Another
            </Button>
            <Button
              asChild
              className="flex-1 bg-teal hover:bg-teal-dark text-white"
            >
              <a href="/contact">
                Connect with Investors
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
