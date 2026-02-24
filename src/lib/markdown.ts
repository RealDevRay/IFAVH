export function cleanMarkdown(text: string): string {
  if (!text) return '';
  
  let cleaned = text;
  
  cleaned = cleaned.replace(/\*\*\*(.+?)\*\*\*/g, '$1');
  cleaned = cleaned.replace(/\*\*(.+?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.+?)\*/g, '$1');
  
  cleaned = cleaned.replace(/^#{1,6}\s+/gm, '');
  
  cleaned = cleaned.replace(/^[-*•]\s+/gm, '');
  
  cleaned = cleaned.replace(/^\d+\.\s+/gm, '');
  
  cleaned = cleaned.replace(/`([^`]+)`/g, '$1');
  
  cleaned = cleaned.replace(/\n{3,}/g, '\n\n');
  
  return cleaned.trim();
}

export function formatText(text: string): { type: 'header' | 'list' | 'text'; content: string }[] {
  if (!text) return [];
  
  const lines = text.split('\n');
  const result: { type: 'header' | 'list' | 'text'; content: string }[] = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    
    if (trimmed.match(/^#{1,3}\s+/) || trimmed.match(/^(Strengths|Weaknesses|Recommendations|Key Strengths|Critical Gaps|Next Steps|Market Opportunity|Validation Score|Overall Score|Investor Readiness Verdict|Matching Rationale)$/i)) {
      result.push({ type: 'header', content: cleanMarkdown(trimmed) });
    } else if (trimmed.match(/^[-*•]/) || trimmed.match(/^\d+\./)) {
      result.push({ type: 'list', content: cleanMarkdown(trimmed) });
    } else {
      result.push({ type: 'text', content: cleanMarkdown(trimmed) });
    }
  }
  
  return result;
}
