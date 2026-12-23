export interface ToolFaq {
  q: string;
  a: string;
}

export function buildPricingAnswer(name: string, pricing: string): string {
  switch (pricing) {
    case 'free':
      return `Yes. ${name} is listed as a free tool — you can use it without paying. Pricing may change, so verify details on the official website.`;
    case 'freemium':
      return `${name} follows a freemium model: a free tier is available, and paid plans unlock additional features or higher usage limits. Check the official website for current plans.`;
    case 'paid':
      return `${name} is a paid tool. Visit the official website for current pricing and available plans.`;
    case 'free-trial':
      return `${name} offers a free trial; continued use requires a paid plan. Check the official website for trial details.`;
    default:
      return `Pricing for ${name} was not specified in our listing — check the official website for current plans.`;
  }
}
