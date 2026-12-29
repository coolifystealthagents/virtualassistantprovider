import { stockCover } from "../lib/site-stock.mjs";
import { isPruned } from '../lib/approved-pruning';
export type EditorialSection = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  subheadings?: readonly { id: string; heading: string; body: string }[];
  blocks?: readonly ArticleBlock[];
};

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'table'; columns: readonly string[]; rows: readonly (readonly string[])[]; caption?: string }
  | { type: 'checklist'; items: readonly string[] };

export type ArticleBanner = {
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

export type FaqItem = { question: string; answer: string };
export type RelatedLink = { href: string; label: string };

export type Publication = {
  publicationStatus: 'reviewed';
  kind: 'blog' | 'research';
  slug: string;
  title: string;
  description: string;
  published: string;
  updated?: string;
  readingMinutes: number;
  heroImage: string;
  thumbnail?: string;
  heroAlt: string;
  topic: string;
  relatedService: { href: string; label: string };
  relatedResource: { href: string; label: string };
  sources: readonly { label: string; href: string }[];
  sections: readonly EditorialSection[];
  layout?: 'standard' | 'owner';
  intro?: readonly string[];
  banners?: { top?: ArticleBanner; middle?: ArticleBanner; bottom?: ArticleBanner };
  faq?: readonly FaqItem[];
  related?: readonly RelatedLink[];
};

const roleSections = (role: string, work: string, ownerDecisions: string): readonly EditorialSection[] => [
  {
    id: 'scope-the-role',
    heading: `Scope the ${role} role before recruiting`,
    paragraphs: [
      `Start with the recurring ${work}. Name the input, expected output, due time, approved tool, and reviewer for each task. A narrow scope makes the work sample more useful and gives a Philippines-based assistant a clear finish line.`,
      `Keep ${ownerDecisions} with a named owner. Write those boundaries into the role brief so an assistant knows when to stop and who can make the decision.`,
    ],
    subheadings: [{ id: 'definition-of-done', heading: 'Write a definition of done', body: 'Attach one strong example, one common mistake, and the evidence a reviewer should inspect. State what must be true before the task can be marked complete.' }],
  },
  {
    id: 'test-real-work',
    heading: 'Test representative work with safe records',
    paragraphs: [
      `Build a paid sample from realistic ${work}, but replace customer, employee, patient, financial, or account data with invented records. Score the same output for every candidate.`,
      'Assess accuracy, source use, communication, and escalation judgment. A candidate who identifies an unclear instruction can be safer than one who completes the sample quickly by guessing.',
    ],
    subheadings: [{ id: 'score-the-sample', heading: 'Use one review scorecard', body: 'Record accuracy, completeness, tone, tool handling, questions asked, and whether every exception reached the correct owner.' }],
  },
  {
    id: 'control-access',
    heading: 'Open access in measured steps',
    paragraphs: [
      'Use a named account, multi-factor authentication, and the smallest permission set needed for the first task. Keep administrative, billing, export, and recovery rights with a limited owner group.',
      'Move from a safe sample to reviewed drafts, then low-risk live work. Add access only after the earlier stage is accurate and remove access when a task or relationship ends.',
    ],
  },
  {
    id: 'review-first-month',
    heading: 'Review the first month without losing context',
    paragraphs: [
      'Review every early output against its source and save corrections beside the instructions. Group repeated errors by cause so the manager can repair the source, example, access, or training rather than only fixing the latest record.',
      'After the first lane is stable, sample work on a documented cadence. Add one related duty at a time and keep attendance, coaching, backup, and replacement questions with the staffing manager.',
    ],
    subheadings: [{ id: 'weekly-review', heading: 'Run a useful weekly review', body: 'Discuss completed work, exceptions, corrections, access changes, and one improvement to the written process. Keep the meeting tied to evidence from the actual queue.' }],
  },
  {
    id: 'provider-questions',
    heading: 'Ask providers for role-specific proof',
    paragraphs: [
      `Ask how candidates are tested on ${work}, who reviews the first live outputs, and what happens when quality or attendance slips. Request current terms for management, backup, replacement, access, and offboarding.`,
      'Compare every provider against the same role brief and sample. A public claim or directory position does not replace direct verification of current services, contracts, staffing location, and support ownership.',
    ],
  },
];

import { oct22BlogPosts, oct22ResearchPosts } from './oct22-publications';
import { dec29BlogPublications } from './article-blog-dec29-2026';
import { dec17BlogPublications } from './article-blog-dec17-2026';
import { dec16BlogPublications } from './article-blog-dec16-2026';
import { dec15BlogPublications } from './article-blog-dec15-2026';
import { dec13BlogPublications } from './article-blog-dec13-2026';
import { dec8BlogPublications } from './article-blog-dec8-2026';
import { dec10BlogPublications } from './article-blog-dec10-2026';
import { dec11BlogPublications } from './article-blog-dec11-2026';
import { dec12BlogPublications } from './article-blog-dec12-2026';
import { oct25BlogPosts } from './oct25-blog-publications';
import { oct26BlogPosts } from './oct26-blog-publications';
import { oct27BlogPosts } from './oct27-blog-publications';
import { nov02BlogPublications } from './nov02-publications';
import { nov04BlogPublications } from './nov04-publications';
import { nov03BlogPublications } from './nov03-publications';
import { nov05BlogPublications } from './blog-nov05-publications';
import { nov06BlogPublications } from './blog-nov06-publications';
import { nov07BlogPublications } from './blog-nov07-publications';
import { nov08BlogPublications } from './blog-nov08-publications';
import { nov10BlogPublications } from './blog-nov10-publications';
import { nov18BlogPublications } from './blog-nov18-publications';
import { nov19BlogPublications } from './blog-nov19-publications';
import { nov20BlogPublications } from './blog-nov20-publications';
import { nov21BlogPublications } from './blog-nov21-publications';
import { nov22BlogPublications } from './blog-nov22-publications';
import { nov24BlogPublications } from './blog-nov24-publications';
import { nov23BlogPublications } from './blog-nov23-publications';
import { nov17BlogPublications } from './blog-nov17-publications';
import { nov16BlogPublications } from './blog-nov16-publications';
import { nov11BlogPublications } from './blog-nov11-publications';
import { nov09BlogPublications } from './blog-nov09-publications';
import { nov02ResearchPublications } from './nov02-research-publications';
import { nov04ResearchPublications } from './nov04-research-publications';
import { nov03ResearchPublications } from './nov03-research-publications';
import { nov05ResearchPublications } from './research-nov05-publications';
import { nov06ResearchPublications } from './research-nov06-publications';
import { nov07ResearchPublications } from './research-nov07-publications';
import { nov08ResearchPublications } from './research-nov08-publications';
import { nov10ResearchPublications } from './research-nov10-publications';
import { nov18ResearchPublications } from './research-nov18-publications';
import { nov19ResearchPublications } from './research-nov19-publications';
import { nov20ResearchPublications } from './research-nov20-publications';
import { nov21ResearchPublications } from './research-nov21-publications';
import { nov22ResearchPublications } from './research-nov22-publications';
import { nov24ResearchPublications } from './research-nov24-publications';
import { nov23ResearchPublications } from './research-nov23-publications';
import { nov17ResearchPublications } from './research-nov17-publications';
import { nov16ResearchPublications } from './research-nov16-publications';
import { nov11ResearchPublications } from './research-nov11-publications';
import { nov09ResearchPublications } from './research-nov09-publications';
import { oct25ResearchPosts } from './oct25-research-publications';
import { oct26ResearchPosts } from './oct26-research-publications';
import { oct27ResearchPosts } from './oct27-research-publications';

const sourceBlogPosts: readonly Publication[] = [
  ...dec29BlogPublications,
  ...dec17BlogPublications,
  ...dec16BlogPublications,
  ...dec15BlogPublications,
  ...dec13BlogPublications,
  ...dec12BlogPublications,
  ...dec11BlogPublications,
  ...dec10BlogPublications,
  ...dec8BlogPublications,
  ...nov24BlogPublications,
  ...nov23BlogPublications,
  ...nov22BlogPublications,
  ...nov21BlogPublications,
  ...nov20BlogPublications,
  ...nov19BlogPublications,
  ...nov18BlogPublications,
  ...nov17BlogPublications,
  ...nov16BlogPublications,
  ...nov11BlogPublications,
  ...nov10BlogPublications,
  ...nov09BlogPublications,
  ...nov08BlogPublications,
  ...nov07BlogPublications,
  ...nov06BlogPublications,
  ...nov05BlogPublications,
  ...nov03BlogPublications,
  ...nov02BlogPublications,
  ...oct27BlogPosts,
  ...oct26BlogPosts,
  ...oct25BlogPosts,
  ...oct22BlogPosts,
  ];

const researchSections = (question: string, limits: string): readonly EditorialSection[] => [
  { id: 'research-question', heading: 'Define the decision before collecting evidence', paragraphs: [`This report asks ${question}. The review favors official statistics, laws, standards bodies, and clearly identified first-party material.`, 'Country and sector evidence can frame a buyer question, but it cannot prove the skill, reliability, setup, or outcome of one candidate or provider.'], subheadings: [{ id: 'evidence-boundary', heading: 'Keep the evidence boundary visible', body: limits }] },
  { id: 'buyer-use', heading: 'Turn broad evidence into candidate checks', paragraphs: ['Translate each useful signal into a direct request for proof. Use a role-specific paid sample, current references where appropriate, a schedule and recovery test, and written supervision and replacement terms.', 'Apply the same brief and scorecard to every candidate or provider. Record what was observed, what remains self-reported, and who owns the next decision.'] },
  { id: 'access-and-controls', heading: 'Match access to the first verified task', paragraphs: ['Use named accounts, strong authentication, minimum permissions, and a clear offboarding owner. Sensitive or regulated work needs review by the organization responsible for the data and applicable duties.', 'Do not treat a national internet, education, employment, or industry measure as evidence that an individual setup is secure or resilient. Test the actual device, connection, backup, and recovery path needed by the role.'] },
  { id: 'methodology', heading: 'Method and limitations', paragraphs: ['Sources are selected for direct relevance and publisher authority. Values, definitions, coverage periods, and update dates should be checked on the linked source before a buyer relies on them.', limits] },
  { id: 'decision-checklist', heading: 'Use a final decision checklist', paragraphs: ['Confirm the task scope, work sample, reviewer, schedule, access plan, management model, complete price, replacement terms, and offboarding steps in writing.', 'A defensible decision combines source context with individual proof. Where legal, tax, privacy, employment, or professional duties matter, obtain advice for the actual relationship and jurisdiction.'] },
];

const sourceResearchPosts: readonly Publication[] = [
  ...nov24ResearchPublications,
  ...nov23ResearchPublications,
  ...nov22ResearchPublications,
  ...nov21ResearchPublications,
  ...nov20ResearchPublications,
  ...nov19ResearchPublications,
  ...nov18ResearchPublications,
  ...nov17ResearchPublications,
  ...nov16ResearchPublications,
  ...nov11ResearchPublications,
  ...nov10ResearchPublications,
  ...nov09ResearchPublications,
  ...nov08ResearchPublications,
  ...nov07ResearchPublications,
  ...nov06ResearchPublications,
  ...nov05ResearchPublications,
  ...nov03ResearchPublications,
  ...nov02ResearchPublications,
  ...oct27ResearchPosts,
  ...oct26ResearchPosts,
  ...oct25ResearchPosts,
  ...oct22ResearchPosts,
  ];

export const publishedBlogPosts = sourceBlogPosts.filter(post => !isPruned('/blog/' + post.slug)).map(post => ({ ...post, heroImage: stockCover(post.slug), thumbnail: stockCover(post.slug), heroAlt: post.title }));
export const publishedResearchPosts = sourceResearchPosts.filter(post => !isPruned('/research/' + post.slug)).map(post => ({ ...post, heroImage: stockCover(post.slug), thumbnail: stockCover(post.slug), heroAlt: post.title }));
export const publishedEditorialPosts = [...publishedBlogPosts, ...publishedResearchPosts] as const;
export const retainedArticleCount = publishedEditorialPosts.length;
export const originalGeneratedArticleCount = 669;
export const retiredArticleCount = originalGeneratedArticleCount - publishedEditorialPosts.length;
export const retiredBlogCount = originalGeneratedArticleCount - 1;
export const retiredResearchCount = originalGeneratedArticleCount - 1;

export function getPublishedPost(kind: Publication['kind'], slug: string) {
  return (kind === 'blog' ? publishedBlogPosts : publishedResearchPosts).find((post) => post.slug === slug);
}
