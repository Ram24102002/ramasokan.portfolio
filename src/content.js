export const projects = [
  {
    id: 'food-redistribution', name: 'Food Redistribution Platform', type: 'Full-stack web app',
    summary: 'A platform that connects food donors with NGOs based on location.',
    contribution: 'I designed and tested REST APIs for authentication and data handling, and validated the location-based matching logic.',
    flows: ['Donor authentication', 'Donation data', 'NGO matching'],
    stack: ['React', 'Node.js', 'MongoDB'], color: 'mint',
  },
  {
    id: 'void-fashion', name: 'VOID Fashion', type: 'E-commerce · In progress',
    summary: 'A responsive fashion storefront with user authentication.',
    contribution: 'I’m building the storefront and testing sign-in, API responses, and shopping edge cases.',
    flows: ['Storefront', 'Account sign-in', 'Shopping flows'],
    stack: ['React', 'Tailwind CSS', 'Express', 'MongoDB'], color: 'rose',
  },
  {
    id: 'portfolio-website', name: 'Portfolio Website', type: 'Full-stack web app',
    summary: 'A personal portfolio with a contact form backed by an API.',
    contribution: 'I built and deployed the application, and tested form validation and its supporting endpoints.',
    flows: ['Portfolio pages', 'Contact form', 'Message delivery'],
    stack: ['React', 'Express', 'MongoDB', 'Resend'], color: 'lavender',
  },
  {
    id: 'e-shop', name: 'E-Shop', type: 'Final-year project',
    summary: 'An e-commerce application built in a three-person team.',
    contribution: 'I led frontend development and helped with functional testing of application modules.',
    flows: ['Frontend development', 'Application modules', 'Functional testing'],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel'], color: 'gold',
  },
];

export const tools = [
  ['▶', 'Playwright', 'mint'],
  ['Se', 'Selenium', 'gold'],
  ['◉', 'Postman', 'rose'],
  ['◆', 'Jira', 'blue'],
  ['⚛', 'React', 'cyan'],
];

export const skills = [
  ['API Testing', 'lavender'], ['Manual Testing', 'mint'], ['Regression Testing', 'gold'],
  ['Test Automation', 'gold'], ['Test Planning', 'cyan'], ['Test Case Design', 'rose'],
  ['Defect Tracking', 'cyan'], ['Root Cause Analysis', 'rose'], ['REST APIs', 'gold'],
  ['Java', 'blue'], ['JavaScript', 'blue'], ['Node.js', 'mint'],
];

export const credentials = [
  { name: 'Essentials of Prompt Engineering', issuer: 'AWS', image: 'aws-prompt-engineering.jpg' },
  { name: 'Java Full Stack', issuer: 'QSpiders', image: 'java-full-stack.jpg' },
  { name: 'JavaScript Fundamentals', issuer: 'Udemy · 2024', image: 'javascript.jpg' },
  { name: 'Program Management – Beyond the Basics', image: 'program-management.png' },
  { name: 'Bachelor of Computer Applications', issuer: 'University of Madras', image: 'bca.jpg' },
  { name: 'Web Development Internship', issuer: 'Mega Mind Computer Solutions', image: 'internship.jpg', document: 'internship.pdf' },
  { name: 'Cyber Safety', issuer: 'Team Everest · 2021', image: 'cyber-safety.jpg', document: 'cyber-safety.pdf' },
  { name: 'National Service Scheme', image: 'nss.jpg', document: 'nss.pdf' },
  { name: 'Karate', image: 'karate.jpg', document: 'karate.pdf' },
];
