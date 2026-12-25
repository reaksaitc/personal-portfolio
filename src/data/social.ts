import { PROFILE } from './profile';

export const CONTACT_CHANNELS: {
  type: 'location' | 'email' | 'github' | 'phone' | 'linkedin';
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  { type: 'location', label: 'Location', value: PROFILE.location },
  { type: 'email', label: 'Email', value: PROFILE.email, href: 'mailto:' + PROFILE.email },
  { type: 'github', label: 'GitHub', value: '@reaksaitc', href: PROFILE.github, external: true },
  { type: 'phone', label: 'Phone', value: PROFILE.phone, href: 'tel:+855964874115' },
  { type: 'linkedin', label: 'LinkedIn', value: 'Reaksa Din', href: PROFILE.linkedin, external: true },
];
