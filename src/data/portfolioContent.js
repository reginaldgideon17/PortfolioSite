export const defaultContent = {
  siteName: 'CodeWithGhost',
  heroName: 'Ghost',
  heroHeadline: 'I build things for the web.',
  heroDescription:
    'I create thoughtful digital experiences with modern web technologies — from a first idea to a website people love using.',
  aboutHeading: "I'm passionate about creating digital solutions.",
  aboutDescription:
    "I'm Reginald Gideon Sowah, the developer behind CodeWithGhost. I enjoy turning ideas into useful, clear, and engaging experiences on the web.",
  contactEmail: 'reginaldgideon17@gmail.com',
  projects: [
    {
      id: 'goodfolk',
      name: 'Goodfolk',
      description: 'A warm, minimal storefront for thoughtfully made home goods.',
      language: 'E-commerce concept',
      url: '',
      demoUrl: '',
      topics: [],
      stars: null,
    },
    {
      id: 'northstar',
      name: 'Northstar',
      description: 'A focused workspace for teams to bring their plans together.',
      language: 'Productivity concept',
      url: '',
      demoUrl: '',
      topics: [],
      stars: null,
    },
    {
      id: 'fieldnotes',
      name: 'Fieldnotes',
      description: 'A quiet corner of the internet for notes worth keeping.',
      language: 'Personal platform concept',
      url: '',
      demoUrl: '',
      topics: [],
      stars: null,
    },
  ],
  blog: [],
  skills: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Vite',
    'Node.js',
    'Git',
    'Responsive design',
  ],
}

export function mergeContent(savedContent) {
  if (!savedContent || typeof savedContent !== 'object' || Array.isArray(savedContent)) {
    return defaultContent
  }

  return {
    ...defaultContent,
    ...savedContent,
    projects: Array.isArray(savedContent.projects) ? savedContent.projects : defaultContent.projects,
    blog: Array.isArray(savedContent.blog) ? savedContent.blog : defaultContent.blog,
    skills: Array.isArray(savedContent.skills) ? savedContent.skills : defaultContent.skills,
  }
}
