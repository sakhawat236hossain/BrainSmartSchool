export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const features: Feature[] = [
  {
    id: 'curriculum',
    title: 'Future-Ready Curriculum',
    description:
      'A balanced blend of core academics, STEM, and the humanities that prepares students for tomorrow’s challenges.',
    icon: 'BookOpen',
  },
  {
    id: 'faculty',
    title: 'World-Class Faculty',
    description:
      'Passionate, certified educators with an average of 15+ years of classroom experience and a 9:1 student-teacher ratio.',
    icon: 'Users',
  },
  {
    id: 'campus',
    title: 'Modern Campus',
    description:
      'State-of-the-art science labs, a performing arts center, athletic complex, and tech-enabled classrooms on 12 green acres.',
    icon: 'Building2',
  },
  {
    id: 'character',
    title: 'Character & Leadership',
    description:
      'Daily advisory, service learning, and leadership programs that grow confident, kind, and resilient young people.',
    icon: 'Heart',
  },
  {
    id: 'global',
    title: 'Global Perspective',
    description:
      'World languages, exchange programs, and an international cohort that broaden horizons and cultural understanding.',
    icon: 'Globe',
  },
  {
    id: 'support',
    title: 'Personalized Support',
    description:
      'Dedicated counselors, learning specialists, and college advising that meet every learner where they are.',
    icon: 'ShieldCheck',
  },
];
