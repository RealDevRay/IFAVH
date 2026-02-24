import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2, ArrowRight, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { getMistralResponse } from '@/lib/ai-service';
import { cleanMarkdown } from '@/lib/markdown';

const SYSTEM_PROMPT = `You are an AI Startup Idea Validator. Analyze startup ideas and provide structured feedback.

Provide your response in this EXACT format:

## Validation Score: [X]/10

### Strengths:
- [Point 1]
- [Point 2]
- [Point 3]

### Weaknesses:
- [Point 1]
- [Point 2]
- [Point 3]

### Market Opportunity:
[2-3 sentences about market potential]

### Recommended Next Steps:
1. [Action 1]
2. [Action 2]
3. [Action 3]

Be concise, actionable, and specific. Rate honestly - a good score is 7+/10.`;

interface ValidationResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  market: string;
  nextSteps: string[];
  fullResponse: string;
}

function extractScore(response: string): number {
  const match = response.match(/Validation Score:\s*(\d+)/);
  return match ? parseInt(match[1]) : 0;
}

function extractList(response: string, section: string): string[] {
  const lines = response.split('\n');
  let inSection = false;
  const items: string[] = [];
  
  for (const line of lines) {
    if (line.toLowerCase().includes(section.toLowerCase())) {
      inSection = true;
      continue;
    }
    if (inSection) {
      if (line.match(/^#{1,3}\s+/) || line.match(/^(Recommended|Market)/i)) {
        break;
      }
      const trimmed = line.replace(/^[-*•]\s*/, '').trim();
      if (trimmed) {
        items.push(trimmed);
      }
    }
  }
  return items;
}

export default function IdeaValidator() {
  const [idea, setIdea] = useState('');
  const [industry, setIndustry] = useState('');
  const [stage, setStage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [error, setError] = useState('');

  const handleValidate = async () => {
    if (!idea.trim()) {
      setError('Please describe your startup idea');
      return;
    }

    setIsLoading(true);
    setError('');

    const userMessage = `
Startup Idea: ${idea}
Industry: ${industry || 'Not specified'}
Stage: ${stage || 'Not specified'}

Please validate this startup idea and provide detailed feedback.
    `.trim();

    const response = await getMistralResponse(SYSTEM_PROMPT, userMessage, 800);

    const score = extractScore(response);
    const strengths = extractList(response, 'Strengths');
    const weaknesses = extractList(response, 'Weaknesses');
    
    const lines = response.split('\n');
    let market = '';
    let inMarket = false;
    for (const line of lines) {
      if (line.toLowerCase().includes('market opportunity')) {
        inMarket = true;
        continue;
      }
      if (inMarket) {
        if (line.match(/^#{1,3}\s+/) || line.toLowerCase().includes('recommended')) {
          break;
        }
        if (line.trim()) {
          market += line.trim() + ' ';
        }
      }
    }
    
    const nextSteps: string[] = [];
    let inSteps = false;
    for (const line of lines) {
      if (line.toLowerCase().includes('recommended next steps')) {
        inSteps = true;
        continue;
      }
      if (inSteps) {
        if (line.match(/^#{1,3}\s+/) || (!line.match(/^\d+\./) && line.trim() && !line.includes('.'))) {
          if (!line.toLowerCase().includes('recommended')) break;
        }
        const trimmed = line.replace(/^\d+\.\s*/, '').trim();
        if (trimmed) {
          nextSteps.push(trimmed);
        }
      }
    }

    setResult({
      score,
      strengths,
      weaknesses,
      market,
      nextSteps,
      fullResponse: response,
    });

    setIsLoading(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-orange-500';
    return 'text-red-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 8) return 'bg-green-100';
    if (score >= 6) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const reset = () => {
    setIdea('');
    setIndustry('');
    setStage('');
    setResult(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange/10 rounded-full text-orange text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          AI-Powered Analysis
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy mb-3">
          Startup Idea Validator
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Describe your startup idea and get instant AI-powered feedback on its viability, 
          market potential, and areas for improvement.
        </p>
      </div>

      {!result ? (
        <Card className="border border-gray-200 shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="idea" className="text-navy font-medium">
                Describe Your Startup Idea *
              </Label>
              <Textarea
                id="idea"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="What problem does your startup solve? What is your unique solution? Who are your target customers?"
                className="min-h-[150px]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry" className="text-navy font-medium">
                  Industry
                </Label>
                <Input
                  id="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g., FinTech, HealthTech, SaaS"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stage" className="text-navy font-medium">
                  Current Stage
                </Label>
                <Input
                  id="stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  placeholder="e.g., Idea, MVP, Early Revenue"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <Button
              onClick={handleValidate}
              disabled={isLoading}
              className="w-full bg-navy hover:bg-navy-dark text-white h-12"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing your idea...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Validate My Idea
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
            <div className={`p-8 text-center ${getScoreBg(result.score)}`}>
              <div className="text-sm text-gray-600 mb-2">Validation Score</div>
              <div className={`text-6xl font-bold ${getScoreColor(result.score)}`}>
                {result.score}/10
              </div>
              <div className="text-gray-600 mt-2">
                {result.score >= 8
                  ? 'Excellent potential!'
                  : result.score >= 6
                  ? 'Promising with room for improvement'
                  : 'Needs significant refinement'}
              </div>
            </div>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-navy mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Strengths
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
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    Areas to Improve
                  </h4>
                  <ul className="space-y-2">
                    {result.weaknesses.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-orange-500 mt-1">•</span>
                        {cleanMarkdown(item)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {result.market && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-navy mb-2">Market Opportunity</h4>
                  <p className="text-sm text-gray-600">{cleanMarkdown(result.market)}</p>
                </div>
              )}

              {result.nextSteps.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-navy mb-3">Recommended Next Steps</h4>
                  <ol className="space-y-2">
                    {result.nextSteps.map((step, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="w-5 h-5 bg-navy text-white rounded-full flex items-center justify-center text-xs shrink-0">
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
              Try Another Idea
            </Button>
            <Button
              asChild
              className="flex-1 bg-orange hover:bg-orange-dark text-white"
            >
              <a href="/contact">
                Get Expert Feedback
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
