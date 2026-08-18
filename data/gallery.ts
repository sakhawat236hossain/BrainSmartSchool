export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: 'Campus' | 'Events' | 'Classrooms' | 'Sports';
  span?: boolean;
};

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://picsum.photos/seed/c06c533122/1200/792',
    alt: 'Aerial view of the BrainSmart School campus on a sunny day',
    category: 'Campus',
    span: true,
  },
  {
    id: 'g2',
    src: 'https://picsum.photos/seed/36f9252276/800/528',
    alt: 'Students collaborating in a modern science lab',
    category: 'Classrooms',
  },
  {
    id: 'g3',
    src: 'https://picsum.photos/seed/fbed20622a/800/528',
    alt: 'Middle school students working at desks with laptops',
    category: 'Classrooms',
  },
  {
    id: 'g4',
    src: 'https://picsum.photos/seed/4e28862f8c/1200/792',
    alt: 'School graduation ceremony with students in caps and gowns',
    category: 'Events',
    span: true,
  },
  {
    id: 'g5',
    src: 'https://picsum.photos/seed/1f278a8e64/800/528',
    alt: 'Soccer match on the school field at sunset',
    category: 'Sports',
  },
  {
    id: 'g6',
    src: 'https://picsum.photos/seed/03213340be/800/528',
    alt: 'Students performing in a theater production',
    category: 'Events',
  },
  {
    id: 'g7',
    src: 'https://picsum.photos/seed/cd669543e8/800/528',
    alt: 'School library with students reading at tables',
    category: 'Campus',
  },
  {
    id: 'g8',
    src: 'https://picsum.photos/seed/a299a505ff/800/528',
    alt: 'Teacher leading a discussion in a bright classroom',
    category: 'Classrooms',
  },
  {
    id: 'g9',
    src: 'https://picsum.photos/seed/ee091251e4/800/528',
    alt: 'Swimmers competing in the school pool',
    category: 'Sports',
  },
  {
    id: 'g10',
    src: 'https://picsum.photos/seed/ca7c6cce85/800/528',
    alt: 'Students planting in the school garden',
    category: 'Campus',
  },
  {
    id: 'g11',
    src: 'https://picsum.photos/seed/c065608e66/800/528',
    alt: 'Student painting on a canvas in the art studio',
    category: 'Classrooms',
  },
  {
    id: 'g12',
    src: 'https://picsum.photos/seed/164aabd4bd/800/528',
    alt: 'Track athletes running on the school track',
    category: 'Sports',
  },
  {
    id: 'g13',
    src: 'https://picsum.photos/seed/1dd8273cfb/800/528',
    alt: 'Orchestra students performing with instruments',
    category: 'Events',
  },
  {
    id: 'g14',
    src: 'https://picsum.photos/seed/fc6237c7bb/800/528',
    alt: 'Students walking through a tree-lined campus pathway',
    category: 'Campus',
  },
  {
    id: 'g15',
    src: 'https://picsum.photos/seed/7bb6f0acdc/800/528',
    alt: 'Science classroom with microscopes and lab equipment',
    category: 'Classrooms',
  },
  {
    id: 'g16',
    src: 'https://picsum.photos/seed/3ef3740088/800/528',
    alt: 'Annual science fair with student poster presentations',
    category: 'Events',
  },
  {
    id: 'g17',
    src: 'https://picsum.photos/seed/87f0fd7a75/800/528',
    alt: 'Basketball game in the school gymnasium',
    category: 'Sports',
  },
  {
    id: 'g18',
    src: 'https://picsum.photos/seed/009f99a044/800/528',
    alt: 'Cafeteria with students eating lunch together',
    category: 'Campus',
  },
];

export const galleryCategories = ['All', 'Campus', 'Events', 'Classrooms', 'Sports'] as const;
