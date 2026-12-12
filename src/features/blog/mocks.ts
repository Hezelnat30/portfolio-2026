import type { ApiResponse, Paginated, Post, PostSummary } from './types'

// Temporary fixtures shaped like GET /posts and GET /posts/:slug.
const POSTS: ReadonlyArray<Post> = [
  {
    id: 'p6',
    slug: 'strong-fundamentals-in-the-age-of-ai',
    title: 'Why Strong Fundamentals Still Matter in the Age of AI',
    excerpt:
      'AI can accelerate development, but understanding the code and making sound technical decisions still matter.',
    cover_url: '/images/about-photo.webp',
    content: `
<p>AI has become part of my daily workflow. It drafts components, explains unfamiliar APIs, and catches mistakes I would have missed at 2 AM. But the more I lean on it, the more I notice <strong>where fundamentals actually pay off</strong>.</p>
<p>Generated code is only as good as your ability to <u>evaluate it</u>. If you cannot tell why a solution works, you also cannot tell when it <s>works</s> only looks like it works.</p>
<h2>Reading beats generating</h2>
<p>Most of my time is spent reading code, not writing it. Knowing how the event loop, rendering, and caching behave lets me review a suggestion in seconds instead of guessing.</p>
<blockquote>AI writes the first draft. Fundamentals decide whether it ships.</blockquote>
<h2>What I keep practicing</h2>
<ul>
  <li>Reading framework source when the docs are not enough</li>
  <li>Writing small things without help, just to stay sharp</li>
  <li>Explaining trade-offs out loud before picking a solution</li>
</ul>
<p>None of this is new advice. Read more on <a href="https://react.dev" target="_blank" rel="noreferrer">react.dev</a> if you want a good place to start.</p>
`,
    reading_time: 8,
    created_at: '2026-12-10T08:00:00.000Z',
    updated_at: '2026-12-10T08:00:00.000Z',
  },
  {
    id: 'p5',
    slug: 'maintainable-frontend-applications',
    title: 'Building Maintainable Frontend Applications',
    excerpt:
      'Thoughts on component architecture, code organization, and keeping frontend projects easy to change.',
    cover_url: null,
    content:
      '<p>Maintainability is mostly about <strong>making change cheap</strong>. Placeholder content.</p>',
    reading_time: 7,
    created_at: '2026-11-22T08:00:00.000Z',
    updated_at: '2026-11-22T08:00:00.000Z',
  },
  {
    id: 'p4',
    slug: 'learning-beyond-the-code',
    title: 'Learning Beyond the Code',
    excerpt:
      'Exploring new technologies, understanding trade-offs, and improving the way we build software.',
    cover_url: null,
    content: '<p>Placeholder content for this story.</p>',
    reading_time: 4,
    created_at: '2026-11-03T08:00:00.000Z',
    updated_at: '2026-11-03T08:00:00.000Z',
  },
  {
    id: 'p3',
    slug: 'loaders-over-use-effect',
    title: 'Loaders Over useEffect',
    excerpt:
      'Why fetching in route loaders makes pages simpler, faster, and easier to reason about.',
    cover_url: null,
    content: '<p>Placeholder content for this story.</p>',
    reading_time: 6,
    created_at: '2026-10-18T08:00:00.000Z',
    updated_at: '2026-10-18T08:00:00.000Z',
  },
  {
    id: 'p2',
    slug: 'designing-with-hard-shadows',
    title: 'Designing With Hard Shadows',
    excerpt:
      'Notes on the neo-brutalist touches behind this portfolio and how they stay accessible.',
    cover_url: null,
    content: '<p>Placeholder content for this story.</p>',
    reading_time: 5,
    created_at: '2026-09-29T08:00:00.000Z',
    updated_at: '2026-09-29T08:00:00.000Z',
  },
  {
    id: 'p1',
    slug: 'hello-layover',
    title: 'Hello, Layover',
    excerpt: 'The first entry: why I started writing between deploys.',
    cover_url: null,
    content: '<p>Placeholder content for this story.</p>',
    reading_time: 3,
    created_at: '2026-09-01T08:00:00.000Z',
    updated_at: '2026-09-01T08:00:00.000Z',
  },
]

function sortedPosts(): Post[] {
  return [...POSTS].sort((a, b) => b.created_at.localeCompare(a.created_at))
}

function toSummary({ content: _content, ...summary }: Post): PostSummary {
  return summary
}

export function getPostsMock(
  page: number,
  limit: number,
): ApiResponse<Paginated<PostSummary>> {
  const posts = sortedPosts()
  const totalPages = Math.max(1, Math.ceil(posts.length / limit))

  if (page > totalPages) {
    return { success: false, message: 'Page not found', data: null }
  }

  const start = (page - 1) * limit
  return {
    success: true,
    message: 'OK',
    data: {
      items: posts.slice(start, start + limit).map(toSummary),
      meta: { page, limit, total: posts.length, total_pages: totalPages },
    },
  }
}

export function getPostMock(slug: string): ApiResponse<Post> {
  const post = POSTS.find((item) => item.slug === slug)

  if (!post) {
    return { success: false, message: 'Story not found', data: null }
  }

  return { success: true, message: 'OK', data: post }
}
