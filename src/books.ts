export interface Book {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  pages: number;
  published: string;
  buyUrl: string;
}

export const books: Book[] = [
  {
    id: 'book-01',
    title: 'When We Were Twenty',
    subtitle: 'The Summer We Thought Would Last Forever',
    description:
      'A memoir about the friendships, decisions, mistakes and behind-the-scenes work that shaped Paradox 2026. At its heart, it is about the people who made that time matter.',
    pages: 621,
    published: 'November 2026',
    buyUrl: 'https://www.amazon.com/dp/B0HRFQJP27',
  },
  {
    id: 'book-02',
    title: 'Beyond the Degree',
    subtitle: 'Part 1: Lessons in Leadership, Community, and Growth',
    description:
      'A collection of lessons from running student societies, organising events and working with teams while still a student. It looks at what those experiences can teach beyond the classroom.',
    pages: 106,
    published: 'November 2026',
    buyUrl: 'https://www.amazon.com/dp/B0HS477SMP',
  },
];
