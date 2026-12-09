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
    title: 'WHEN WE WERE TWENTY',
    subtitle: 'The Summer We Thought Would Last Forever',
    description:
      'A memoir about friendship, leadership, mistakes, and the unforgettable summer of Paradox 2026. More than a story about events, it is about the people who quietly changed who we became.',
    pages: 621,
    published: 'November 2026',
    buyUrl: 'https://www.amazon.com/dp/B0HRFQJP27',
  },
  {
    id: 'book-02',
    title: 'Beyond the Degree',
    subtitle: 'Part 1: Lessons in Leadership, Community, and Growth',
    description:
      'Notes from running student societies, organizing large-scale events, and leading teams while still a student. What building communities actually teaches you that a classroom cannot.',
    pages: 106,
    published: 'November 2026',
    buyUrl: 'https://www.amazon.com/dp/B0HS477SMP',
  },
];
