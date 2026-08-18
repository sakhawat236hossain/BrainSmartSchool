export type TrustBadgeIcon =
  | 'CalendarDays'
  | 'GraduationCap'
  | 'UsersRound'
  | 'Award'
  | 'Globe2'
  | 'BadgeCheck';

export type TrustBadge = {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  icon: TrustBadgeIcon;
};

export const trustBadges: TrustBadge[] = [
  { id: 'established', label: 'Established', value: 2010, prefix: 'Est. ', icon: 'CalendarDays' },
  { id: 'students', label: 'Students', value: 500, suffix: '+', icon: 'GraduationCap' },
  { id: 'faculty', label: 'Expert Faculty', value: 96, suffix: '+', icon: 'UsersRound' },
  { id: 'acceptance', label: 'College Acceptance', value: 98, suffix: '%', icon: 'Award' },
  { id: 'countries', label: 'Countries Represented', value: 15, suffix: '+', icon: 'Globe2' },
  { id: 'accreditation', label: 'Accredited Institution', value: 100, suffix: '%', icon: 'BadgeCheck' },
];
