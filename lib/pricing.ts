import { AITool } from '@/types';

export const PRICING_LABELS: Record<AITool['pricing'], string> = {
  free: 'Free',
  freemium: 'Freemium',
  paid: 'Paid',
  'free-trial': 'Free Trial',
};

export const PRICING_BADGE: Record<AITool['pricing'], string> = {
  free: 'bg-green-100 text-green-800',
  freemium: 'bg-blue-100 text-blue-800',
  paid: 'bg-purple-100 text-purple-800',
  'free-trial': 'bg-yellow-100 text-yellow-800',
};

export function describePricingMix(tools: AITool[]): string {
  const counts: Record<string, number> = {};
  tools.forEach((t) => {
    counts[t.pricing] = (counts[t.pricing] ?? 0) + 1;
  });
  const parts = [
    counts.free ? `${counts.free} free` : '',
    counts.freemium ? `${counts.freemium} freemium` : '',
    counts['free-trial'] ? `${counts['free-trial']} free trial` : '',
    counts.paid ? `${counts.paid} paid` : '',
  ].filter(Boolean);
  if (parts.length <= 1) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}
