import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "AlgoVision",
    description:
      "Interactive web application visualizing sorting and searching algorithms with dynamic animations, quizzes, progress tracking, discussion forum, and AI chatbot support.",
    technologies: [
      "React.js",
      "Framer Motion",
      "Ollama AI",
      "JavaScript",
      "CSS3",
      "HTML5",
    ],
    githubLink: "https://github.com/chinmay080503/AlgoVision",
    demoLink: "https://algovisionapp.netlify.app/",
    image: "/projects/algovision.png",
  },
  {
    title: 'Expense Tracker',
    description: 'Web application built with the MERN stack to help users track and manage daily expenses, with features like adding transactions, viewing history, and visualizing data through interactive charts.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'CSS3', 'HTML5'],
    githubLink: 'https://github.com/chinmay080503/expensetracker',
    demoLink: 'https://xpensetrackerapplication.netlify.app/',
    image: '/projects/expensetracker.png',
  },
  {
    title: "Dynamic Gradebook",
    description:
      "Excel-based student tracker automating calculations with formulas, validation, and conditional formatting for academic use.",
    technologies: [
      "Excel",
      "Formulas",
      "Data Validation",
      "Conditional Formatting",
    ],
    githubLink: "https://github.com/chinmay080503/Dynamic-Gradebook",
    demoLink: "/projects/DynamicGradebook.xlsx",
    image: "/projects/DynamicGradebook.jpg",
  },
];
