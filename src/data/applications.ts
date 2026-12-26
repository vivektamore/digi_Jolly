export type ApplicationId = 'lms' | 'oee';

export interface ApplicationConfig {
  id: ApplicationId;
  name: string;
  fullName: string;
  description: string;
  launchUrl: string;
  buttonLabel: string;
  portLabel: string;
  ariaLabel: string;
  iconBgClass: string;
  subtitleColorClass: string;
  buttonColorClass: string;
}

export const APPLICATIONS: ApplicationConfig[] = [
  {
    id: 'lms',
    name: 'LMS',
    fullName: 'Learning Management System',
    description:
      'Access learning resources, training modules, employee development programs and assessments.',
    launchUrl: 'http://192.168.8.163:3000',
    buttonLabel: 'Launch LMS',
    portLabel: 'PORT 3000',
    ariaLabel: 'Launch LMS — Learning Management System',
    iconBgClass: 'bg-lms-icon-bg border-lms-accent/15',
    subtitleColorClass: 'text-lms-accent',
    buttonColorClass: 'bg-brand-red group-hover:bg-brand-burgundy',
  },
  {
    id: 'oee',
    name: 'OEE Monitoring',
    fullName: 'Overall Equipment Effectiveness',
    description:
      'Monitor machine performance, production efficiency, availability, performance and quality in real time.',
    launchUrl: 'http://192.168.8.163:5173',
    buttonLabel: 'Launch OEE',
    portLabel: 'PORT 5173',
    ariaLabel: 'Launch OEE Monitoring — Overall Equipment Effectiveness',
    iconBgClass: 'bg-oee-icon-bg border-brand-red/15',
    subtitleColorClass: 'text-brand-red',
    buttonColorClass: 'bg-brand-burgundy group-hover:bg-brand-red',
  },
];

export const LOCKED_SLOTS_COUNT = 2;
