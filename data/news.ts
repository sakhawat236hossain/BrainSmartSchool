export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
};

export const news: NewsItem[] = [
  {
    id: 'n1',
    title: 'BrainSmart Robotics Team Wins State Championship',
    excerpt:
      'Our Upper School robotics squad took first place at the Illinois State Invitational, earning a spot at the national finals in April.',
    date: '2026-03-14',
    category: 'Achievements',
    image: 'https://picsum.photos/seed/48d17ac285/1200/792',
  },
  {
    id: 'n2',
    title: 'Annual Spring Gala Raises Record $280,000 for Scholarships',
    excerpt:
      'Thanks to the generosity of our community, this year’s gala set a new fundraising record to support need-based financial aid.',
    date: '2026-02-28',
    category: 'Community',
    image: 'https://picsum.photos/seed/b370622c1e/1200/792',
  },
  {
    id: 'n3',
    title: 'Middle School Musical “Into the Woods” Delights Full Houses',
    excerpt:
      'Three sold-out performances showcased the talent and dedication of our Middle School cast, crew, and orchestra.',
    date: '2026-02-10',
    category: 'Arts',
    image: 'https://picsum.photos/seed/017fd81e3d/1200/792',
  },
  {
    id: 'n4',
    title: 'BrainSmart Debuts New STEM Innovation Wing',
    excerpt:
      'A 15,000-square-foot expansion adds three science labs, a makerspace, and a robotics arena to our campus.',
    date: '2026-01-22',
    category: 'Campus',
    image: 'https://picsum.photos/seed/48d17ac285/1200/792',
  },
  {
    id: 'n5',
    title: '12 Seniors Named National Merit Finalists',
    excerpt:
      'Twelve members of the Class of 2026 have been recognized as National Merit Scholarship finalists — a school record.',
    date: '2026-01-15',
    category: 'Achievements',
    image: 'https://picsum.photos/seed/cc352a13dd/1200/792',
  },
  {
    id: 'n6',
    title: 'Community Service Corps Logs 5,200 Volunteer Hours',
    excerpt:
      'Students across all divisions partnered with 18 local organizations, from food banks to literacy programs.',
    date: '2025-12-18',
    category: 'Community',
    image: 'https://picsum.photos/seed/ab9540f66e/1200/792',
  },
  {
    id: 'n7',
    title: 'Varsity Basketball Reaches Regional Finals',
    excerpt:
      'Our boys’ and girls’ teams both advanced to the regional championship games in a thrilling winter season.',
    date: '2025-12-10',
    category: 'Sports',
    image: 'https://picsum.photos/seed/4e28862f8c/1200/792',
  },
  {
    id: 'n8',
    title: 'Winter Concert Series Draws Record Attendance',
    excerpt:
      'Orchestra, band, and choir performances filled the performing arts center across three evenings in December.',
    date: '2025-12-05',
    category: 'Arts',
    image: 'https://picsum.photos/seed/4fab899154/1200/792',
  },
  {
    id: 'n9',
    title: 'Model UN Delegation Wins Best School at State Conference',
    excerpt:
      'Our Model UN team brought home the Best School Delegation award from the Illinois State Conference.',
    date: '2025-11-20',
    category: 'Achievements',
    image: 'https://picsum.photos/seed/9c2961882d/1200/792',
  },
  {
    id: 'n10',
    title: 'New Garden-to-Table Program Launches in Primary School',
    excerpt:
      'Primary students now grow, harvest, and prepare food from the school garden as part of a new wellness initiative.',
    date: '2025-11-08',
    category: 'Campus',
    image: 'https://picsum.photos/seed/d45d92c2db/1200/792',
  },
  {
    id: 'n11',
    title: 'Exchange Students from Madrid Arrive for Fall Semester',
    excerpt:
      'Twelve students from our partner school in Spain join our community for a semester of cultural exchange.',
    date: '2025-10-15',
    category: 'Community',
    image: 'https://picsum.photos/seed/f7adfa7df8/1200/792',
  },
  {
    id: 'n12',
    title: 'Cross Country Teams Sweep Conference Championships',
    excerpt:
      'Both varsity cross country teams claimed conference titles, with three runners qualifying for state.',
    date: '2025-10-03',
    category: 'Sports',
    image: 'https://picsum.photos/seed/223e95ff63/1200/792',
  },
];

export const newsCategories = ['All', 'Achievements', 'Community', 'Arts', 'Campus', 'Sports'] as const;
