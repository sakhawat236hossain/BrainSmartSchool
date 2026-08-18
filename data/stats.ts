export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export const stats: Stat[] = [
  { id: 'students', label: 'Students Enrolled', value: 1240, suffix: '+' },
  { id: 'faculty', label: 'Expert Faculty', value: 96, suffix: '+' },
  { id: 'programs', label: 'Programs Offered', value: 48, suffix: '+' },
  { id: 'years', label: 'Years of Excellence', value: 30, suffix: '+' },
];
