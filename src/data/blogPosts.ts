export interface BlogPostMeta {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const blogPosts: BlogPostMeta[] = [
  {
    id: 'designers-should-look-at-ai-evals',
    title: 'I Built My Own AI Evals Course to Learn How Evals Work',
    subtitle: 'Why AI evaluation is an exciting place for designers to bring their expertise.',
    date: 'October 2026',
    readTime: '5 min read',
    tags: ['AI Evals', 'Product Design', 'AI'],
  },
  {
    id: 'to-agentify-or-not',
    title: 'To Agentify or Not',
    subtitle: 'Criteria for using agents instead of screens',
    date: 'September 2026',
    readTime: '4 min read',
    tags: ['AI', 'Product Design', 'Workflows'],
  },
  {
    id: 'thinking-beyond-screens',
    title: 'Designers Have to Think Beyond Screens',
    subtitle: 'And other things I had to learn the hard way.',
    date: 'July 2026',
    readTime: '14 min read',
    tags: ['Systems Thinking', 'Product Design', 'AI'],
  },
];
