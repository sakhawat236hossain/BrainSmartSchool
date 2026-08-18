export type Extracurricular = {
  id: string;
  title: string;
  category: 'Sports' | 'Arts' | 'Clubs' | 'STEM';
  description: string;
  image: string;
  schedule: string;
  grades: string;
};

export const extracurriculars: Extracurricular[] = [
  // Sports
  {
    id: 'soccer',
    title: 'Soccer',
    category: 'Sports',
    description: 'Boys’ and girls’ teams compete in the regional league across JV and varsity divisions. Emphasis on teamwork, fitness, and sportsmanship.',
    image: 'https://picsum.photos/seed/9730f4dedd/1200/792',
    schedule: 'Tue & Thu, 3:45 – 5:15 PM',
    grades: 'Grades 6 – 12',
  },
  {
    id: 'basketball',
    title: 'Basketball',
    category: 'Sports',
    description: 'Court skills, conditioning, and competitive play. Our varsity teams have reached the state quarterfinals three years running.',
    image: 'https://picsum.photos/seed/47aac28610/1200/792',
    schedule: 'Mon & Wed, 3:45 – 5:30 PM',
    grades: 'Grades 5 – 12',
  },
  {
    id: 'swimming',
    title: 'Swim Team',
    category: 'Sports',
    description: 'Stroke technique, endurance, and racing strategy in our six-lane indoor pool. Open to all ability levels.',
    image: 'https://picsum.photos/seed/a27d830833/1200/792',
    schedule: 'Fri, 3:30 – 5:00 PM',
    grades: 'Grades 3 – 12',
  },
  {
    id: 'track',
    title: 'Track & Field',
    category: 'Sports',
    description: 'Sprint, distance, jumping, and throwing events. Athletes train for regional and state-level meets each spring.',
    image: 'https://picsum.photos/seed/223e95ff63/1200/792',
    schedule: 'Tue & Thu, 3:45 – 5:00 PM',
    grades: 'Grades 6 – 12',
  },

  // Arts
  {
    id: 'theater',
    title: 'Theater & Drama',
    category: 'Arts',
    description: 'Acting, directing, and stagecraft culminating in two full productions each year — a fall play and a spring musical.',
    image: 'https://picsum.photos/seed/017fd81e3d/1200/792',
    schedule: 'Mon – Thu, 3:45 – 5:30 PM',
    grades: 'Grades 6 – 12',
  },
  {
    id: 'orchestra',
    title: 'Orchestra & Band',
    category: 'Arts',
    description: 'Strings, winds, and percussion ensembles perform at assemblies, concerts, and regional festivals throughout the year.',
    image: 'https://picsum.photos/seed/6de796cb35/1200/792',
    schedule: 'Wed & Fri, 3:45 – 5:00 PM',
    grades: 'Grades 4 – 12',
  },
  {
    id: 'visualarts',
    title: 'Visual Arts Studio',
    category: 'Arts',
    description: 'Drawing, painting, ceramics, and digital art. Student work is exhibited in our gallery space each semester.',
    image: 'https://picsum.photos/seed/46efe22916/1200/792',
    schedule: 'Tue, 3:45 – 5:15 PM',
    grades: 'Grades 3 – 12',
  },
  {
    id: 'choir',
    title: 'Choir & Vocal Ensemble',
    category: 'Arts',
    description: 'Vocal technique, harmony, and performance. The ensemble tours annually and performs at community events.',
    image: 'https://picsum.photos/seed/865ddf2d24/1200/792',
    schedule: 'Mon & Wed, 3:45 – 4:45 PM',
    grades: 'Grades 5 – 12',
  },

  // Clubs
  {
    id: 'debate',
    title: 'Debate & Model UN',
    category: 'Clubs',
    description: 'Research, argumentation, and diplomacy. Members compete in regional tournaments and attend national Model UN conferences.',
    image: 'https://picsum.photos/seed/6f6d5e93e6/1200/792',
    schedule: 'Thu, 3:45 – 5:00 PM',
    grades: 'Grades 7 – 12',
  },
  {
    id: 'ecology',
    title: 'Ecology & Garden Club',
    category: 'Clubs',
    description: 'Tending the school garden, composting, and leading campus sustainability initiatives. Hands-on environmental stewardship.',
    image: 'https://picsum.photos/seed/9ce36bcb15/1200/792',
    schedule: 'Wed, 3:45 – 4:45 PM',
    grades: 'Grades 3 – 8',
  },
  {
    id: 'service',
    title: 'Community Service Corps',
    category: 'Clubs',
    description: 'Student-led service projects partnering with local food banks, shelters, and literacy programs. Over 5,000 hours logged last year.',
    image: 'https://picsum.photos/seed/ab9540f66e/1200/792',
    schedule: 'Flexible, project-based',
    grades: 'Grades 6 – 12',
  },
  {
    id: 'journalism',
    title: 'Journalism & Yearbook',
    category: 'Clubs',
    description: 'Reporting, editing, photography, and design. Students produce the school newspaper, yearbook, and a literary magazine.',
    image: 'https://picsum.photos/seed/4cba0bf06f/1200/792',
    schedule: 'Tue & Thu, 3:45 – 5:00 PM',
    grades: 'Grades 6 – 12',
  },

  // STEM
  {
    id: 'robotics',
    title: 'Robotics Team',
    category: 'STEM',
    description: 'Design, build, and program robots for FIRST competitions. Our team won the 2026 state championship and qualified for nationals.',
    image: 'https://picsum.photos/seed/48d17ac285/1200/792',
    schedule: 'Mon, Wed, Fri, 3:45 – 5:30 PM',
    grades: 'Grades 7 – 12',
  },
  {
    id: 'coding',
    title: 'Coding Club',
    category: 'STEM',
    description: 'Web development, game design, and app building. Beginners and advanced coders welcome — projects showcased each term.',
    image: 'https://picsum.photos/seed/b801f584f8/1200/792',
    schedule: 'Thu, 3:45 – 5:00 PM',
    grades: 'Grades 5 – 12',
  },
  {
    id: 'scienceolympiad',
    title: 'Science Olympiad',
    category: 'STEM',
    description: 'Competitive science events across 23 disciplines — from anatomy to bridge building. Regional and state-level competition.',
    image: 'https://picsum.photos/seed/0b3c656f40/1200/792',
    schedule: 'Tue, 3:45 – 5:15 PM',
    grades: 'Grades 6 – 12',
  },
  {
    id: 'mathclub',
    title: 'Math Olympiad',
    category: 'STEM',
    description: 'Problem-solving sessions and competition prep for Mathcounts, AMC, and regional math olympiads. For students who love a challenge.',
    image: 'https://picsum.photos/seed/f086c7cff3/1200/792',
    schedule: 'Mon, 3:45 – 4:45 PM',
    grades: 'Grades 4 – 12',
  },
];

export const programCategories = ['All', 'Sports', 'Arts', 'Clubs', 'STEM'] as const;
