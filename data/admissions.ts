export type AdmissionStep = {
  id: string;
  step: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
};

export const admissionSteps: AdmissionStep[] = [
  {
    id: 'inquiry',
    step: 1,
    title: 'Inquiry',
    description:
      'Submit an online inquiry form to express your interest. Our admissions team will reach out within two business days to answer your questions and schedule a campus visit.',
    duration: 'Day 1 – 3',
    icon: 'HelpCircle',
  },
  {
    id: 'application',
    step: 2,
    title: 'Application',
    description:
      'Complete the formal application form, submit required documents (report cards, teacher recommendations), and pay the non-refundable application fee.',
    duration: 'Week 1 – 2',
    icon: 'FileText',
  },
  {
    id: 'assessment',
    step: 3,
    title: 'Assessment & Visit',
    description:
      'Your child attends a shadow day and completes a grade-appropriate assessment. Younger students participate in a play-based observation; older students sit for a placement test.',
    duration: 'Week 2 – 4',
    icon: 'ClipboardCheck',
  },
  {
    id: 'enrollment',
    step: 4,
    title: 'Enrollment',
    description:
      'Receive your admission decision. If accepted, sign the enrollment agreement, submit the enrollment deposit, and complete registration to secure your child’s seat.',
    duration: 'Week 4 – 6',
    icon: 'CheckCircle2',
  },
];

export type EligibilityRow = {
  grade: string;
  ageBy: string;
  assessment: string;
  documents: string;
};

export const eligibilityData: EligibilityRow[] = [
  {
    grade: 'Kindergarten',
    ageBy: '5 years by Sept 1',
    assessment: 'Play-based observation',
    documents: 'Birth certificate, immunization records',
  },
  {
    grade: 'Grades 1 – 5',
    ageBy: '6 – 10 years',
    assessment: 'Reading & math screening',
    documents: 'Report cards (2 years), teacher recommendation',
  },
  {
    grade: 'Grades 6 – 8',
    ageBy: '11 – 13 years',
    assessment: 'Placement test (math, reading, writing)',
    documents: 'Transcripts, 2 teacher recommendations',
  },
  {
    grade: 'Grades 9 – 12',
    ageBy: '14 – 18 years',
    assessment: 'SSAT or ISEE, interview',
    documents: 'Transcripts, 2 recommendations, essay',
  },
];

export type FeeRow = {
  grade: string;
  applicationFee: string;
  tuition: string;
  technologyFee: string;
  total: string;
};

export const feeStructure: FeeRow[] = [
  { grade: 'Kindergarten', applicationFee: '$75', tuition: '$14,500', technologyFee: '$450', total: '$14,950' },
  { grade: 'Grades 1 – 5', applicationFee: '$75', tuition: '$16,200', technologyFee: '$550', total: '$16,750' },
  { grade: 'Grades 6 – 8', applicationFee: '$75', tuition: '$18,400', technologyFee: '$650', total: '$19,050' },
  { grade: 'Grades 9 – 12', applicationFee: '$100', tuition: '$21,800', technologyFee: '$750', total: '$22,550' },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const admissionFaqs: FaqItem[] = [
  {
    id: 'faq1',
    question: 'When does the application open and when is the deadline?',
    answer:
      'Applications for the 2026 – 2027 academic year open on September 1, 2025. The priority deadline is January 15, 2026. Applications received after this date are reviewed on a rolling basis as seats remain available.',
  },
  {
    id: 'faq2',
    question: 'Is financial aid available?',
    answer:
      'Yes. We are committed to making a BrainSmart education accessible. Approximately 22% of our students receive need-based financial aid. Families apply for aid through the FACTS Grant & Aid Assessment service after submitting the enrollment application.',
  },
  {
    id: 'faq3',
    question: 'What happens during the assessment day?',
    answer:
      'For Kindergarten applicants, the assessment is a play-based observation in a small group setting. For Grades 1 – 8, students complete reading and math screenings. For Grades 9 – 12, applicants submit SSAT or ISEE scores and attend a 30-minute interview with a faculty member.',
  },
  {
    id: 'faq4',
    question: 'Can my child visit the school before applying?',
    answer:
      'Absolutely. We offer weekly campus tours and shadow days where prospective students spend a half-day attending classes with a student host. Schedule a visit through our Contact page or call the admissions office directly.',
  },
  {
    id: 'faq5',
    question: 'Do you accept mid-year transfers?',
    answer:
      'Yes, mid-year transfers are considered when seats are available. The admissions team will review transcripts and arrange an assessment. Contact us as early as possible to discuss availability for your child’s grade level.',
  },
  {
    id: 'faq6',
    question: 'What is your student-to-teacher ratio?',
    answer:
      'Our average class size is 16 students with an overall student-to-teacher ratio of 9:1. Primary classrooms have a lead teacher and a co-teacher, bringing the ratio to 8:1 in those grades.',
  },
];
