export type Program = {
  id: string;
  title: string;
  level: string;
  description: string;
  image: string;
  highlights: string[];
};

export const programs: Program[] = [
  {
    id: 'primary',
    title: 'Primary School',
    level: 'Grades K – 5',
    description:
      'A nurturing, play-based foundation where literacy, numeracy, and curiosity take root through hands-on exploration.',
    image: 'https://picsum.photos/seed/9c2961882d/1200/792',
    highlights: ['Phonics & reading workshops', 'Inquiry-based math & science', 'Daily outdoor learning'],
  },
  {
    id: 'middle',
    title: 'Middle School',
    level: 'Grades 6 – 8',
    description:
      'A bridge years program that deepens academic rigor while supporting social-emotional growth and independence.',
    image: 'https://picsum.photos/seed/85043ff06e/1200/792',
    highlights: ['STEM & design lab', 'World languages (Spanish, French, Mandarin)', '1:1 laptop program'],
  },
  {
    id: 'secondary',
    title: 'Secondary School',
    level: 'Grades 9 – 12',
    description:
      'A college-preparatory program with 22 AP courses, dual-enrollment options, and dedicated college counseling.',
    image: 'https://picsum.photos/seed/58d891514b/1200/792',
    highlights: ['22 Advanced Placement courses', 'Dual-enrollment with local university', 'Senior capstone project'],
  },
];
