import type { IntentCategory } from '../types';

const categories: { category: IntentCategory; keywords: string[] }[] = [
  { category: 'Frontend', keywords: ['landing page', 'frontend', 'css', 'html', 'ui', 'web page'] },
  { category: 'Backend', keywords: ['server', 'api', 'database', 'backend', 'node', 'express'] },
  { category: 'UI/UX', keywords: ['ux', 'user experience', 'design system', 'prototype', 'interface'] },
  { category: 'React', keywords: ['react', 'jsx', 'components', 'hooks', 'react router'] },
  { category: 'Node.js', keywords: ['node', 'nodejs', 'npm', 'express'] },
  { category: 'Python', keywords: ['python', 'django', 'flask', 'data science'] },
  { category: 'Marketing', keywords: ['marketing', 'campaign', 'brand', 'audience', 'seo'] },
  { category: 'Resume', keywords: ['resume', 'cv', 'cover letter', 'experience'] },
  { category: 'Content Writing', keywords: ['article', 'blog', 'copywriting', 'content'] },
  { category: 'Research', keywords: ['research', 'analysis', 'study', 'report'] },
  { category: 'Business', keywords: ['business', 'strategy', 'growth', 'startup'] },
  { category: 'Education', keywords: ['education', 'lesson', 'course', 'training'] }
];

export function detectIntent(prompt: string): IntentCategory {
  const normalized = prompt.toLowerCase();

  for (const item of categories) {
    if (item.keywords.some((keyword) => normalized.includes(keyword))) {
      return item.category;
    }
  }

  return 'General';
}
