/**
 * Site Configuration
 * ──────────────────
 * Update this file to change portfolio content without modifying component code.
 *
 * ASSETS:
 *   Profile photo → place image at public/assets/profile/photo.jpg
 *                 → set profilePhoto to '/assets/profile/photo.jpg'
 *   Resume PDF    → place file at public/assets/resume/resume.pdf
 *                 → set resumeAvailable to true
 *   Gallery       → add images to public/assets/gallery/
 *                 → list paths in gallery.images array
 */

const siteConfig = {
  personal: {
    name: 'Shiv Shankar',
    title: 'Education Professional | Event Coordinator | Higher Education Network Builder',
    tagline:
      'Connecting Educators, Building Opportunities, and Driving Academic Excellence.',
    email: 'shivshanksrivas@gmail.com',
    phone: '+91 7704815702',
    linkedin: 'https://linkedin.com/in/shiv-shankar-682a0316b',
    linkedinDisplay: 'linkedin.com/in/shiv-shankar-682a0316b',
    city: '', // e.g. "Mumbai, India"
  },

  seo: {
    title: 'Shiv Shankar | Education Professional & Event Coordinator',
    description:
      'Professional portfolio of Shiv Shankar — education leader, event coordinator, and higher education network builder specializing in academic conferences and stakeholder engagement.',
    keywords:
      'Shiv Shankar, education professional, event coordinator, higher education, conference planning, academic networking',
  },

  // Set to image path after uploading, e.g. '/assets/profile/photo.jpg'
  profilePhoto: null,

  about: {
    summary:
      'Dedicated education professional with experience in coordinating academic events, engaging with higher education leaders, and fostering meaningful collaborations within the education sector. Passionate about creating impactful learning opportunities and supporting academic excellence through strategic event management and stakeholder engagement.',
    // Or use placeholder until you add your own text:
    // summary: 'Add your professional summary here.',
  },

  stats: [
    { label: 'Education Events Coordinated', value: 0, suffix: '+' },
    { label: 'Educators Connected', value: 0, suffix: '+' },
    { label: 'Professional Collaborations', value: 0, suffix: '+' },
    { label: 'Successful Projects', value: 0, suffix: '+' },
  ],

  featuredAchievement: {
    title: 'Successfully Hosted an Education Conference',
    highlights: [
      'Coordinated with Higher Education Leaders',
      'Managed Conference Operations',
      'Facilitated Academic Networking',
      'Supported Knowledge Sharing Initiatives',
      'Ensured Successful Event Execution',
    ],
  },

  experience: [
    {
      id: 1,
      title: 'Job Title',
      organization: 'Organization',
      duration: 'Duration',
      description: 'Description',
    },
    {
      id: 2,
      title: 'Job Title',
      organization: 'Organization',
      duration: 'Duration',
      description: 'Description',
    },
  ],

  education: [
    {
      id: 1,
      degree: 'Degree',
      institution: 'Institution',
      year: 'Year',
      description: 'Description',
    },
  ],

  skills: [
    { name: 'Event Management', icon: 'calendar' },
    { name: 'Education Coordination', icon: 'graduation' },
    { name: 'Higher Education Networking', icon: 'network' },
    { name: 'Leadership', icon: 'leadership' },
    { name: 'Communication', icon: 'communication' },
    { name: 'Project Management', icon: 'project' },
    { name: 'Stakeholder Management', icon: 'stakeholder' },
    { name: 'Public Relations', icon: 'pr' },
    { name: 'Team Coordination', icon: 'team' },
    { name: 'Conference Planning', icon: 'conference' },
  ],

  certifications: [],

  resume: {
    path: '/assets/resume/resume.pdf',
    available: false,
    comingSoonText: 'Resume Coming Soon',
  },

  gallery: {
    title: 'Event Gallery',
    placeholder: 'Upload Event Photos',
    categories: ['Conference Photos', 'Professional Events', 'Workshops', 'Seminars'],
    images: [],
  },

  testimonials: [],

  timeline: [
    {
      id: 1,
      year: '2024',
      title: 'Hosted Education Conference',
      description: 'Successfully coordinated and hosted a major education conference with higher education leaders.',
    },
    {
      id: 2,
      year: '2023',
      title: 'Expanded Professional Network',
      description: 'Built meaningful collaborations across the education sector.',
    },
    {
      id: 3,
      year: '2022',
      title: 'Career in Education',
      description: 'Began professional journey in education coordination and event management.',
    },
  ],

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Resume', href: '#resume' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],

  footer: {
    tagline: 'Education Professional | Event Coordinator',
    copyright: '© 2026 Shiv Shankar. All Rights Reserved.',
  },
};

export default siteConfig;
