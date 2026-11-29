export interface Job { position: string; company: string; start: string; end?: string; note?: string; points: string[]; stack: string[]; }
export interface Project { name: string; award?: string; logo: string; text: string; links: { label: string; url: string }[]; }
export interface Award { rank: string; name: string; issuer: string; date: string; icon: string; text: string; }
export interface Volunteer { position: string; organization: string; location: string; start: string; end?: string; text: string; }

export const IMG = 'assets/images/';

export const SECTIONS = ['About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Volunteer', 'Courses'];

export const ROLES = {
  calm: ['Senior JavaScript Developer', 'Project Lead', 'Web Architect'],
  mad: ['Pixel Painter', 'Signal Whisperer', 'Zoneless Believer', 'Frontend Artist'],
};

// Dates are ISO months (YYYY-MM); leave `end` out for current positions.
export const JOBS: Job[] = [
  {
    position: 'Senior Frontend Developer & Project Lead', company: 'MEDGULF Saudi Arabia (via Shamsieh)', start: '2026-03',
    points: [
      `Leading the frontend architecture and development of MEDGULF Saudi Arabia's core health application.`,
      `Architected and built core health system modules in JavaScript and TypeScript, establishing a modular, scalable frontend foundation and high-performance user interfaces.`,
      `Lead day-to-day technical execution and project delivery, partnering with cross-functional teams within the PMO to digitalize complex insurance workflows and streamline the user experience.`,
      `Set architectural patterns, code quality standards and review practices across the frontend codebase to ensure long-term maintainability and reliable releases.`,
    ],
    stack: ['Angular 21', 'TypeScript', 'PrimeNG', 'Solution Architecture'],
  },
  {
    position: 'Full-Stack Developer / Consultant', company: 'Tamrah Applications', start: '2025-12', end: '2026-06', note: 'consultant from March 2026',
    points: [
      `Architected and built the entire frontend from scratch for the flagship application, Livin Journey.`,
      `Created and open-sourced ngx-directo, a custom Angular library that serves as the critical foundation for the web platform.`,
      `Maximized performance with Angular 19+, PrimeNG, Signals and zoneless change detection for ultra-fast rendering.`,
      `Integrated Firebase services to power real-time features and push notifications via FCM.`,
    ],
    stack: ['Angular 19+', 'Zoneless', 'Firebase', 'FCM'],
  },
  {
    position: 'Frontend Cross-Platform Developer', company: 'CR2 Ltd', start: '2025-07', end: '2025-12',
    points: [
      `Built white-labeled Angular 14+ and Ionic projects, using modern features like Signals and standalone components.`,
      `Migrated APIs from SOAP to RESTful and optimized shared components.`,
      `Integrated Ionic and Capacitor to implement native device features.`,
    ],
    stack: ['Angular 14+', 'Ionic', 'Capacitor'],
  },
  {
    position: 'Frontend Developer', company: 'Classera', start: '2023-02', end: '2025-07',
    points: [
      `Built and maintained complex applications using Angular 16+, AngularJS and React.js with modular, reusable architectures.`,
      `Implemented reactive data flows using RxJS and managed global React state via Zustand, Hooks and Context API.`,
      `Developed responsive, accessible interfaces with Angular Material, Material UI and styled-components/SCSS.`,
      `Integrated the Form.io SDK for dynamic forms and delivered educational content via Go1 and Alison APIs.`,
    ],
    stack: ['Angular 16+', 'React.js', 'RxJS', 'Zustand'],
  },
];

/** `core` skills are highlighted; `more` fills in the rest. */
export const SKILL_GROUPS: { name: string; text: string; core: string[]; more: string[] }[] = [
  {
    name: 'Frontend engineering',
    text: 'Fast, accessible interfaces with reactive state and components built to be reused.',
    core: ['Angular', 'React.js', 'TypeScript'],
    more: ['JavaScript', 'Signals', 'Zoneless', 'RxJS', 'Zustand', 'PrimeNG', 'Material UI', 'Sass', 'BEM'],
  },
  {
    name: 'Architecture',
    text: 'Modular foundations, clear patterns and quality standards that keep large codebases maintainable.',
    core: ['Solution architecture', 'System architecture'],
    more: ['Component libraries', 'Code quality standards', 'Code review', 'API integration'],
  },
  {
    name: 'Mobile & backend',
    text: 'Cross-platform apps with native features, and the real-time services behind them.',
    core: ['Ionic', 'Capacitor', 'Firebase'],
    more: ['Cloud Firestore', 'Push notifications', 'Remote Config', 'Auth', 'Spring Boot', 'REST APIs'],
  },
  {
    name: 'Leading & collaborating',
    text: 'Turning complex requirements into shipped work, and helping teammates grow along the way.',
    core: ['Project delivery', 'Cross-functional leadership'],
    more: ['Peer mentoring', 'Software consulting', 'UI/UX problem-solving'],
  },
];

export const SKILLS: { name: string; icon: string }[] = [
  ['Angular'], ['AngularJS'], ['React.js', 'React'], ['RxJs'], ['Zustand'], ['Flask'], ['Cakephp'], ['Mysql'], ['Sqlite'], ['Sass'],
  ['Bootstrap'], ['CSS', 'CSS3'], ['HTML', 'Html5'], ['Javascript'], ['Typescript'], ['Jquery'], ['Python'], ['Java'], ['PHP'],
  ['Kotlin'], ['C++'], ['Git'], ['Bitbucket'], ['Github'], ['Jira'],
].map(([name, file = name]) => ({ name, icon: `${IMG}skills/${encodeURIComponent(file)}.png` }));

export const PROJECTS: Project[] = [
  {
    name: 'Shakey', award: '1st place, NASA Space Apps', logo: 'shakey.png',
    text: `AI-powered seismic detection and 3D visualization. I led the front-end development and design, building a 3D platform to visualize seismic activity on the Moon and Mars. Integrated the AI-detected data, displaying quakes' locations and details interactively, and cleaned the dataset for future ML applications.`,
    links: [{ label: 'GitHub', url: 'https://github.com/ahmaed0hakam/shakey' }, { label: 'Demo', url: 'https://ahmaed0hakam.github.io/shakey' }],
  },
  {
    name: 'Masari', award: 'ZINC AI Hackathon finalist', logo: 'masari.png',
    text: `A web application that helps career shifters and returnees create personalized learning paths. Using GenAI, the platform curates courses, lessons and learning paths tailored to individual needs, with a learning assistant chatbot for interactive guidance.`,
    links: [
      { label: 'GitHub', url: 'https://github.com/ahmaed0hakam/Masari' },
      { label: 'Design', url: 'https://www.figma.com/design/vLhXrcgmwlb0yc5HKiPIdn/Masari-WebApp?node-id=1-6&t=PBWWy7jNjdYurQTj-0' },
      { label: 'Slides', url: 'https://docs.google.com/presentation/d/1YTGZZcoZN6ehW-t8URilu2CKidUsejom/edit?usp=drive_link&ouid=108034611713022403834&rtpof=true&sd=true' },
    ],
  },
  {
    name: 'Qissah', award: '1st place, Tahaluf GenAI Hackathon', logo: 'qissah.png',
    text: `An AI-powered platform that personalizes storytelling for children, enhancing creativity and engagement. It answers the need for unique, engaging stories tailored to each child's interests and imagination.`,
    links: [{ label: 'GitHub', url: 'https://github.com/ahmaed0hakam/QISSAH' }, { label: 'Slides', url: 'https://www.canva.com/design/DAF5z-jCM-c/QDunrrno1D8tCrpfHYEgkA/edit' }],
  },
  {
    name: 'WeOwl', logo: 'weowl.png',
    text: `A web application that improves parents' communication with school staff. It makes it easier for parents to follow their children's level and everything related to them, and to reach their teachers online without much effort.`,
    links: [{ label: 'GitHub', url: 'https://github.com/ahmaed0hakam/WeOwl' }],
  },
  {
    name: 'COVID-19 Data Science Project', logo: 'default.svg.png',
    text: `Explored a dataset of COVID-19 cases and deaths across multiple countries: cleaned it, handled missing values, analyzed it and visualized the findings in proper figures, leaving it ready for ML applications.`,
    links: [{ label: 'GitHub', url: 'https://github.com/ahmaed0hakam/Covid19-data-science-project' }],
  },
];

export const AWARDS: Award[] = [
  { rank: 'first place', name: 'NASA Space Apps Challenge', issuer: 'NASA - National Aeronautics and Space Administration', date: 'Oct 2024', icon: 'nasa.png', text: 'Secured first place by addressing the "Seismic Detection Across the Solar System" challenge.' },
  { rank: 'finalist, top 4', name: 'ZINC AI Hackathon', issuer: 'Zain Innovation Campus (ZINC)', date: 'Sep 2024', icon: 'zinc.png', text: 'Placed in the top 4 out of 30+ teams and 150+ participants, passing all filtration rounds with our idea, "masArI".' },
  { rank: 'first place', name: `Tahaluf Al Emarat's Generative AI Hackathon`, issuer: 'Tahaluf Al Emarat Technical Solutions', date: 'Jan 2024', icon: 'tahaluf.png', text: 'Achieved the top position and played a pivotal part in the creation of "Qissah".' },
];

export const VOLUNTEERING: Volunteer[] = [
  { position: 'Volunteer', organization: 'Namaa Association for Community Development', location: 'Zarqa, Jordan', start: '2023-07', text: 'Supporting elders, orphans and small businesses through community events and initiatives as part of the Tamkeen department.' },
  { position: 'Media Manager and Co-founder', organization: 'Nasmo Just', location: 'Irbid, Jordan', start: '2021-02', end: '2023-07', text: 'Delivered innovative ideas and resources aimed at academic development.' },
];

export const COURSES = [
  { name: 'Advanced React', provider: 'Meta' },
  { name: 'Foundations of Coding Back-End', provider: 'Microsoft' },
  { name: 'Introduction to Programming With C#', provider: 'Microsoft' },
  { name: 'Getting Started with Go', provider: 'University of California, Irvine' },
  { name: 'Functions, Methods, and Interfaces in Go', provider: 'University of California, Irvine' },
];

export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmaed-alhafi/', icon: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.750h4V21H3zM9.500 9.750h3.800v1.550h.06c.53-.95 1.830-1.950 3.760-1.950 4.020 0 4.760 2.500 4.760 5.760V21h-3.960v-5.220c0-1.250-.02-2.850-1.740-2.850-1.740 0-2 1.360-2 2.760V21H9.500z' },
  { name: 'GitHub', url: 'https://github.com/ahmaed0hakam', icon: 'M12 2a10 10 0 0 0-3.160 19.490c.5.09.68-.22.68-.48v-1.700c-2.780.6-3.370-1.340-3.370-1.340-.45-1.160-1.110-1.470-1.110-1.470-.91-.62.07-.61.07-.61 1 .07 1.530 1.030 1.530 1.030.89 1.530 2.340 1.090 2.910.83.09-.65.35-1.090.63-1.340-2.220-.25-4.550-1.110-4.550-4.940 0-1.090.39-1.980 1.030-2.680-.1-.25-.45-1.270.1-2.650 0 0 .84-.27 2.750 1.020a9.580 9.580 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.55 1.380.2 2.400.1 2.650.64.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.36.31.68.92.68 1.850v2.750c0 .27.18.58.69.48A10 10 0 0 0 12 2z' },
  { name: 'Instagram', url: 'https://www.instagram.com/ahmaed.alhafi/', icon: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6zM8 4a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zM12 6.8a5.2 5.2 0 1 1 0 10.4 5.2 5.2 0 0 1 0-10.4zM12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4zM17.2 5.500a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z' },
  { name: 'Facebook', url: 'https://www.facebook.com/ahmaed.alhafi/', icon: 'M14 22v-8.500h2.850l.45-3.500H14V7.800c0-1 .28-1.700 1.730-1.700h1.820V3A24 24 0 0 0 14.900 2.850c-2.630 0-4.430 1.600-4.430 4.550V10H7.500v3.500h2.970V22z' },
  { name: 'X (Twitter)', url: 'https://twitter.com/ahmaed_hakam', icon: 'M17.700 3h3.070l-6.700 7.660L22 21h-6.170l-4.830-6.320L5.470 21H2.400l7.170-8.190L2 3h6.320l4.370 5.770zm-1.080 16.200h1.700L7.450 4.700H5.620z' },
];
