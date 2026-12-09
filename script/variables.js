const skill_elem = document.getElementById("skills");
const skills_logo = document.getElementById("skill_logos");
const skill_logo_parent = document.querySelector(".logo_parent");

const project_list = document.getElementById("project_list");

const socials = document.getElementById("socials");

const nav = document.getElementById("navigation");

const docFrag = document.createDocumentFragment();

const array_of_skill_logos = [
  {
    src: "./assets/html_logo.png",
    alt: "HTML Logo",
    id: "html_logo",
    text: "HTML5",
  },
  {
    src: "./assets/css_logo.png",
    alt: "CSS Logo",
    id: "css_logo",
    text: "CSS3",
  },
  {
    src: "./assets/js_logo.jpeg",
    alt: "JavaScript",
    id: "js_logo",
    text: "JavaScript",
  },
  {
    src: "./assets/react_logo.jpeg",
    alt: "React Logo",
    id: "react_logo",
    text: "React",
  },
  {
    src: "./assets/py_logo.jpeg",
    alt: "Python Logo",
    id: "py_logo",
    text: "Python",
  },
  {
    src: "./assets/git_logo.jpeg",
    alt: "Git Logo",
    id: "git_logo",
    text: "Git & GitHub",
  },
  {
    src: "./assets/vs_logo.png",
    alt: "VS Code Logo",
    id: "vs_logo",
    text: "VS Code Editor",
  },
  {
    src: "./assets/resp_logo.png",
    alt: "Responsive Design Logo",
    id: "resp_logo",
    text: "Responsive Design",
  },
];

const array_of_projects = [
  {
    src: "./assets/image_Apex_ROI.jpeg",
    name: "Apex ROI",
    alt: "Apex ROI Icon",
    desc: "A single-page-app that calculates users return on investment.",
    id: "apex_roi",
    href: "https://joseph-ndu.github.io/Apex-ROI/",
  },
  {
    src: "./assets/image_Synapse_Hub.jpeg",
    name: "Synapse Hub",
    alt: "Synapse Hub Icon",
    desc: "A modern B2B Task Management Hub",
    id: "synapse_hub",
    href: "https://joseph-ndu.github.io/Synapse-Hub/",
  },
];
