export type FacultyMember = {
  id: string;
  name: string;
  title: string;
  department: 'Leadership' | 'English & Humanities' | 'STEM' | 'Arts' | 'World Languages' | 'Athletics';
  bio: string;
  photo: string;
  email: string;
};

export const faculty: FacultyMember[] = [
  // Leadership
  {
    id: 'f1',
    name: 'Dr. Eleanor Hartwell',
    title: 'Head of School',
    department: 'Leadership',
    bio: 'Ed.D., Harvard Graduate School of Education. 22 years in education leadership. Believes every child deserves to be known deeply.',
    photo: 'https://picsum.photos/seed/2e2daebbcb/600/396',
    email: 'e.hartwell@brainsmartschool.edu',
  },
  {
    id: 'f2',
    name: 'Marcus Chen',
    title: 'Assistant Head of School',
    department: 'Leadership',
    bio: 'M.Ed., Stanford University. Oversees curriculum and faculty development. Former Middle School principal.',
    photo: 'https://picsum.photos/seed/9257ecd618/600/396',
    email: 'm.chen@brainsmartschool.edu',
  },

  // English & Humanities
  {
    id: 'f3',
    name: 'Sarah Whitfield',
    title: 'English Department Chair',
    department: 'English & Humanities',
    bio: 'M.A. in English Literature, Columbia University. 15 years teaching AP English. Passionate about the power of storytelling.',
    photo: 'https://picsum.photos/seed/02704a08eb/600/396',
    email: 's.whitfield@brainsmartschool.edu',
  },
  {
    id: 'f4',
    name: 'James Okonkwo',
    title: 'History & Social Studies',
    department: 'English & Humanities',
    bio: 'M.A. in History, University of Chicago. Teaches AP World History. Believes history is a conversation, not a lecture.',
    photo: 'https://picsum.photos/seed/a1b7091d94/600/396',
    email: 'j.okonkwo@brainsmartschool.edu',
  },

  // STEM
  {
    id: 'f5',
    name: 'Dr. Priya Raman',
    title: 'Science Department Chair',
    department: 'STEM',
    bio: 'Ph.D. in Biology, MIT. 12 years teaching AP Biology and Chemistry. Leads the Science Olympiad team.',
    photo: 'https://picsum.photos/seed/f5d7d73859/600/396',
    email: 'p.raman@brainsmartschool.edu',
  },
  {
    id: 'f6',
    name: 'David Kim',
    title: 'Mathematics & Robotics',
    department: 'STEM',
    bio: 'M.S. in Applied Mathematics, UCLA. Teaches AP Calculus and coaches the state champion robotics team.',
    photo: 'https://picsum.photos/seed/ec17a28a62/600/396',
    email: 'd.kim@brainsmartschool.edu',
  },
  {
    id: 'f7',
    name: 'Lisa Anderson',
    title: 'Computer Science',
    department: 'STEM',
    bio: 'B.S. in Computer Science, Carnegie Mellon. Former software engineer. Teaches coding, app development, and AI fundamentals.',
    photo: 'https://picsum.photos/seed/5c5b9be10a/600/396',
    email: 'l.anderson@brainsmartschool.edu',
  },

  // Arts
  {
    id: 'f8',
    name: 'Maria Gonzalez',
    title: 'Visual Arts Chair',
    department: 'Arts',
    bio: 'M.F.A., Rhode Island School of Design. Exhibited nationally. Believes art teaches students to see the world differently.',
    photo: 'https://picsum.photos/seed/79b11dfd09/600/396',
    email: 'm.gonzalez@brainsmartschool.edu',
  },
  {
    id: 'f9',
    name: 'Thomas Brooks',
    title: 'Music & Orchestra Director',
    department: 'Arts',
    bio: 'M.M., Juilliard. Professional cellist. Directs the school orchestra and choir. 18 years of teaching experience.',
    photo: 'https://picsum.photos/seed/a1b7091d94/600/396',
    email: 't.brooks@brainsmartschool.edu',
  },

  // World Languages
  {
    id: 'f10',
    name: 'Sofia Martinez',
    title: 'Spanish & French',
    department: 'World Languages',
    bio: 'M.A. in Romance Languages, NYU. Native Spanish speaker. Leads the annual exchange program with Madrid.',
    photo: 'https://picsum.photos/seed/cf49911195/600/396',
    email: 's.martinez@brainsmartschool.edu',
  },
  {
    id: 'f11',
    name: 'Kenji Tanaka',
    title: 'Mandarin Chinese',
    department: 'World Languages',
    bio: 'M.Ed. in Language Pedagogy, University of Tokyo. 10 years teaching Mandarin. Coordinates the Japan exchange program.',
    photo: 'https://picsum.photos/seed/9257ecd618/600/396',
    email: 'k.tanaka@brainsmartschool.edu',
  },

  // Athletics
  {
    id: 'f12',
    name: 'Coach Robert Jackson',
    title: 'Athletics Director',
    department: 'Athletics',
    bio: 'B.S. in Kinesiology, University of Michigan. Former college basketball player. Coaches varsity basketball and track.',
    photo: 'https://picsum.photos/seed/a91188d515/600/396',
    email: 'r.jackson@brainsmartschool.edu',
  },
];

export const facultyDepartments = [
  'All', 'Leadership', 'English & Humanities', 'STEM', 'Arts', 'World Languages', 'Athletics',
] as const;
