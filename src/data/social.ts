export const CONTACT_CHANNELS: {
  type: 'location' | 'email' | 'github' | 'telegram' | 'linkedin';
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  { type: 'location', label: 'Location', value: 'Phnom Penh, Cambodia' },
  { type: 'email', label: 'Email', value: 'rasydin77@gmail.com', href: 'mailto:rasydin77@gmail.com' },
  { type: 'github', label: 'GitHub', value: 'Explore my work', href: 'https://github.com/Din-Rasy', external: true },
  { type: 'telegram', label: 'Telegram', value: '@Din_Rasy', href: 'https://t.me/Din_Rasy', external: true },
  { type: 'linkedin', label: 'LinkedIn', value: 'Connect professionally', href: 'https://www.linkedin.com/in/din-rasy-2511423b1/', external: true },
];
