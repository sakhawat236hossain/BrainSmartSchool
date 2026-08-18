export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'BrainSmart has been a transformational place for our daughter. The teachers truly know her as a learner and as a person, and she has grown in confidence beyond what we imagined.',
    name: 'Sarah Mitchell',
    role: 'Parent, Grade 7',
    initials: 'SM',
  },
  {
    id: 't2',
    quote:
      'I came in shy and unsure of myself. The advisory program and the robotics club helped me find my voice and a community that celebrates curiosity.',
    name: 'Daniel Okafor',
    role: 'Student, Grade 11',
    initials: 'DO',
  },
  {
    id: 't3',
    quote:
      'The college counseling was exceptional. My son was guided with care and intention, and he is now thriving at his first-choice university. We are deeply grateful.',
    name: 'Priya Raman',
    role: 'Parent, Alumnus ’23',
    initials: 'PR',
  },
  {
    id: 't4',
    quote:
      'As a faculty member, I have never felt more supported in my craft. The professional development and collaborative culture here are second to none.',
    name: 'James Whitfield',
    role: 'Science Department Chair',
    initials: 'JW',
  },
  {
    id: 't5',
    quote:
      'The performing arts program gave my daughter a stage and a second family. The productions are professional-grade and the joy is palpable.',
    name: 'Lena Brooks',
    role: 'Parent, Grade 9',
    initials: 'LB',
  },
];
