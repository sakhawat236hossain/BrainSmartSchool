export type CurriculumLevel = {
  id: string;
  label: string;
  gradeRange: string;
  overview: string;
  image: string;
  subjects: { name: string; icon: string }[];
  highlights: string[];
};

export const curriculumLevels: CurriculumLevel[] = [
  {
    id: 'primary',
    label: 'Primary',
    gradeRange: 'Grades K – 5',
    overview:
      'Our Primary program builds a strong foundation in literacy, numeracy, and social-emotional skills through inquiry-based, hands-on learning. Class sizes of 16 and a co-teaching model ensure every child is known and supported.',
    image: 'https://picsum.photos/seed/9c2961882d/1200/792',
    subjects: [
      { name: 'English Language Arts', icon: 'BookOpen' },
      { name: 'Mathematics', icon: 'Calculator' },
      { name: 'Science & Discovery', icon: 'FlaskConical' },
      { name: 'Social Studies', icon: 'Globe' },
      { name: 'Art & Music', icon: 'Palette' },
      { name: 'Physical Education', icon: 'Activity' },
      { name: 'Library & Research', icon: 'Library' },
      { name: 'Social-Emotional Learning', icon: 'Heart' },
    ],
    highlights: [
      '16 students per class with co-teacher',
      'Daily reading and writing workshops',
      'Weekly outdoor and garden-based learning',
      'Singapore Math approach',
    ],
  },
  {
    id: 'middle',
    label: 'Middle',
    gradeRange: 'Grades 6 – 8',
    overview:
      'The Middle School years bridge childhood and adolescence. We deepen academic rigor while surrounding students with advisory support, exploratory electives, and a 1:1 laptop program that builds digital citizenship.',
    image: 'https://picsum.photos/seed/85043ff06e/1200/792',
    subjects: [
      { name: 'English & Literature', icon: 'BookOpen' },
      { name: 'Pre-Algebra & Algebra', icon: 'Calculator' },
      { name: 'Life & Physical Science', icon: 'FlaskConical' },
      { name: 'World Geography', icon: 'Globe' },
      { name: 'World Languages', icon: 'Languages' },
      { name: 'Visual & Performing Arts', icon: 'Palette' },
      { name: 'Health & Wellness', icon: 'Activity' },
      { name: 'Design & Technology', icon: 'Cpu' },
    ],
    highlights: [
      'Daily advisory in groups of 10',
      'Trimester exploratory electives',
      '1:1 laptop program',
      'Annual overnight experiential trip',
    ],
  },
  {
    id: 'secondary',
    label: 'Secondary',
    gradeRange: 'Grades 9 – 12',
    overview:
      'A college-preparatory program offering 22 AP courses, dual-enrollment with a local university, and dedicated college counseling beginning in Grade 10. Students graduate with a capstone project and a clear plan for what comes next.',
    image: 'https://picsum.photos/seed/58d891514b/1200/792',
    subjects: [
      { name: 'AP English Literature', icon: 'BookOpen' },
      { name: 'AP Calculus & Statistics', icon: 'Calculator' },
      { name: 'AP Biology, Chemistry, Physics', icon: 'FlaskConical' },
      { name: 'AP World & U.S. History', icon: 'Globe' },
      { name: 'AP Economics & Psychology', icon: 'Briefcase' },
      { name: 'AP Studio Art & Music Theory', icon: 'Palette' },
      { name: 'Computer Science', icon: 'Cpu' },
      { name: 'Senior Capstone', icon: 'GraduationCap' },
    ],
    highlights: [
      '22 Advanced Placement courses',
      'Dual-enrollment with local university',
      'College counseling from Grade 10',
      'Senior capstone & defense',
    ],
  },
];

export type Methodology = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const methodologies: Methodology[] = [
  {
    id: 'inquiry',
    title: 'Inquiry-Based Learning',
    description:
      'Students drive their own learning through questions, investigations, and real-world problem solving — not memorization.',
    icon: 'Search',
  },
  {
    id: 'personalized',
    title: 'Personalized Pathways',
    description:
      'Small classes and learning specialists let us tailor pace, depth, and support to each student’s strengths and needs.',
    icon: 'UserCheck',
  },
  {
    id: 'interdisciplinary',
    title: 'Interdisciplinary Projects',
    description:
      'Learning crosses subject boundaries. A science unit becomes a writing assignment becomes a community presentation.',
    icon: 'Shuffle',
  },
  {
    id: 'assessment',
    title: 'Growth-Oriented Assessment',
    description:
      'We assess understanding through portfolios, presentations, and reflections — not just tests — so feedback drives growth.',
    icon: 'ClipboardCheck',
  },
];
