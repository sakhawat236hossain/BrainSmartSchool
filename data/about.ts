export type CoreValue = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const coreValues: CoreValue[] = [
  {
    id: 'curiosity',
    title: 'Curiosity',
    description:
      'We believe every question is a doorway to learning. Our classrooms reward wonder and the courage to ask “why?”',
    icon: 'Lightbulb',
  },
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'Honesty, fairness, and accountability are woven into daily school life — from the playground to the exam hall.',
    icon: 'Scale',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      'We hold high expectations for every student and provide the support to meet them — not as pressure, but as belief.',
    icon: 'Award',
  },
  {
    id: 'compassion',
    title: 'Compassion',
    description:
      'Kindness is a practice, not a poster. Through advisory, service, and peer mentoring, students learn to care deeply.',
    icon: 'HeartHandshake',
  },
  {
    id: 'inclusion',
    title: 'Inclusion',
    description:
      'Every family, every story, every identity belongs here. Diversity makes our community — and our learning — stronger.',
    icon: 'Users',
  },
  {
    id: 'growth',
    title: 'Lifelong Growth',
    description:
      'Learning doesn’t end at graduation. We instill habits of reflection and resilience that last a lifetime.',
    icon: 'TrendingUp',
  },
];

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export const milestones: Milestone[] = [
  {
    year: '1995',
    title: 'Founding',
    description:
      'BrainSmart School opens its doors with 48 students and 8 teachers in a converted library building.',
  },
  {
    year: '2001',
    title: 'Campus Expansion',
    description:
      'A 12-acre campus is purchased and a purpose-built Primary wing welcomes its first students.',
  },
  {
    year: '2008',
    title: 'Secondary Division',
    description:
      'Grades 9 – 12 are added, with the first graduating class of 24 seniors in 2012.',
  },
  {
    year: '2014',
    title: 'STEM Innovation Center',
    description:
      'A 20,000 sq ft STEM center opens, housing robotics labs, a makerspace, and a planetarium.',
  },
  {
    year: '2019',
    title: 'Global Exchange Program',
    description:
      'Partnerships with schools in Spain, Japan, and Kenya bring exchange visits and virtual collaboration.',
  },
  {
    year: '2023',
    title: 'Arts & Athletics Complex',
    description:
      'A performing arts center and athletic complex complete, serving 1,200+ students across all divisions.',
  },
  {
    year: '2026',
    title: 'Today',
    description:
      '1,240 students, 96 faculty, and 30 years of graduating curious, compassionate, future-ready leaders.',
  },
];

export const leadership = {
  name: 'Dr. Eleanor Hartwell',
  title: 'Head of School',
  message:
    'For thirty years, BrainSmart has been a place where children are known — not just by name, but by mind, heart, and dream. We believe a great education is not measured by test scores alone, but by the kind of people our graduates become. Walk our halls and you will see curiosity in motion: students debating, building, painting, questioning, and growing into the leaders our world needs. I invite you to visit and feel the difference for yourself.',
  photo: 'https://picsum.photos/seed/ef2f4449d6/800/528',
};

export const missionVision = {
  mission:
    'To nurture curious, confident, and compassionate learners who think critically, act with integrity, and contribute meaningfully to their communities.',
  vision:
    'To be the region’s most trusted K-12 school — a place where every child is known, challenged, and inspired to reach their full potential in a rapidly changing world.',
  story:
    'Founded in 1995 by a group of educators and parents who believed school could be more — more personal, more joyful, more connected to the real world — BrainSmart School began with 48 students in a converted library. Three decades later, we have grown into a 12-acre campus serving 1,240 students across three divisions, but our founding promise has not changed: to know each child deeply and to help them grow into their best selves. Our alumni study at leading universities, lead in their fields, and — most importantly — carry forward the curiosity and character that BrainSmart instilled.',
  image: 'https://picsum.photos/seed/c06c533122/1200/792',
};
