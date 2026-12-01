export type UpdateCategory = 'Blog' | 'Paper' | 'Library' | 'Project';

export interface Update {
  id: string;
  category: UpdateCategory;
  date: string; // YYYY-MM-DD
  title: string;
  description: string;
  link?: {
    href: string;
    label?: string;
    external?: boolean;
  };
}

export const updates: Update[] = [
  {
    id: '2026-07-25-anime-recommender-blog',
    category: 'Blog',
    date: '2026-07-25',
    title: 'Published: 2-Stage Anime Recommender Deep Dive',
    description:
      'Wrote about upgrading from TF-IDF to a production-grade retrieval + LightGBM re-ranking pipeline.',
    link: {
      href: '/blog/anime-recommender-system-guide',
      label: 'Read post',
    },
  },
  {
    id: '2026-06-10-qwen-finetune-blog',
    category: 'Blog',
    date: '2026-06-10',
    title: 'Published: Fine-Tuning Qwen 3B Guide',
    description:
      'Shared practical lessons from fine-tuning Qwen 3B, including data prep, training setup, and evaluation.',
    link: {
      href: '/blog/fine-tuning-qwen-3B-guide',
      label: 'Read post',
    },
  },
  {
    id: '2026-05-20-anime-recommender-project',
    category: 'Project',
    date: '2026-05-20',
    title: 'Shipped Anime Recommendation System v2',
    description:
      'Built a two-stage recommender with Sentence Transformers, ALS collaborative filtering, and LightGBM.',
    link: {
      href: 'https://github.com/satkar400/anime-recommendation-system',
      label: 'View repo',
      external: true,
    },
  },
  {
    id: '2026-04-15-paper-implementation',
    category: 'Paper',
    date: '2026-04-15',
    title: 'Implemented Recommender Systems Paper Concepts',
    description:
      'Translated key ideas from candidate generation and ranking literature into practical pipeline experiments.',
  },
  {
    id: '2026-03-28-library-exploration',
    category: 'Library',
    date: '2026-03-28',
    title: 'Explored LightGBM for Ranking Workloads',
    description:
      'Benchmarked LightGBM feature interactions and training speed for recommendation re-ranking use cases.',
    link: {
      href: 'https://lightgbm.readthedocs.io/',
      label: 'LightGBM docs',
      external: true,
    },
  },
];
