const body = document.querySelector("body");

const home = document.getElementById("home");

const skills = document.getElementById("skills");
const projects = document.getElementById("projects");
const bio = document.getElementById("bio");
const about = document.getElementById("about");

const skill_elem = document.getElementById("skills");
const skills_logo = document.getElementById("skill_logos");
const skill_logo_parent = document.querySelector(".logo_parent");

const project_list = document.getElementById("project_list");

const socials = document.getElementById("socials");

const nav = document.getElementById("navigation");

const view_businessCard = document.querySelector(".view_businessCard");
const view_skills = document.getElementById("view_skills");
const view_projects = document.getElementById("view_all_projects");

const faq_button = document.getElementById("faq_button");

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

const faq_data = [
  {
    question: "Who am I?",
    answer:
      "I'm Joseph Nduonyi, a frontend developer passionate about building modern, responsive, and user-friendly web experiences.",
  },
  {
    question: "What technologies do I work with?",
    answer:
      "I primarily work with HTML, CSS, and JavaScript. I'm also learning Python and expanding my knowledge of full-stack development.",
  },
  {
    question: "What kind of projects do I build?",
    answer:
      "I build interactive websites, dashboards, and web applications focused on usability, functionality, and clean design.",
  },
  {
    question: "Are your websites responsive?",
    answer:
      "Yes. I prioritize responsive design to ensure a consistent experience across desktops, tablets, and mobile devices.",
  },
  {
    question: "Do you accept collaborations?",
    answer:
      "Yes. I'm open to collaborating with developers, designers, and other professionals on meaningful projects.",
  },
  {
    question: "How can I contact you?",
    answer:
      "You can reach me through the contact section of my portfolio or my professional social media profiles.",
  },
];

const contact_details = new Map([
  [
    "profile",
    {
      img_src: "./assets/dev_image.png",
      alt: "Developer Image",
      name: "Joseph Nduonyi",
      role: "Frontend Developer",
    },
  ],

  [
    "phone",
    {
      viewBox: "0 0 24 24",
      path: "M19.95,21q-3.13,0-6.18-1.36T8.23,15.78q-2.5-2.5-3.86-5.55T3,4.05Q3,3.6 3.3,3.3T4.05,3H8.1Q8.45,3 8.73,3.24T9.05,3.8L9.7,7.3Q9.75,7.7 9.68,7.97T9.4,8.45L6.98,10.9q0.5,0.93 1.19,1.79t1.51,1.66q0.78,0.78 1.63,1.44T13.1,17l2.35-2.35q0.22-0.23 0.59-0.34t0.71-0.06l3.45,0.7q0.35,0.1 0.57,0.36T21,15.9v4.05q0,0.45-0.3,0.75T19.95,21ZM6.03,9L7.68,7.35L7.25,5H5.03Q5.15,6.02 5.38,7.02T6.03,9Zm8.95,8.95q0.97,0.43 1.99,0.68T19,18.95v-2.2l-2.35-0.48l-1.68,1.68ZM6.03,9Zm8.95,8.95Z",
      href: ["tel:+234 912 8474 070", "tel:+234 916 7282 258"],
      text: ["+234 912 8474 070", "+234 916 7282 258"],
    },
  ],

  [
    "email",
    {
      viewBox: "0 0 24 24",
      path: "M4,20q-0.82,0-1.41-0.59T2,18V6Q2,5.18 2.59,4.59T4,4H20q0.83,0 1.41,0.59Q22,5.18 22,6V18q0,0.82-0.59,1.41T20,20H4Zm8-7L4,8V18H20V8l-8,5Zm0-2l8-5H4l8,5ZM4,8V6V8V18V8Z",
      href: "mailto:josephnduonyi5@gmail.com",
      text: "josephnduonyi5@gmail.com",
    },
  ],

  [
    "location",
    {
      viewBox: "0 0 24 24",
      path: "M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,19.35q3.05-2.8 4.53-5.09Q18,11.98 18,10.2q0-2.73-1.74-4.46Q14.53,4 12,4T7.74,5.74Q6,7.47 6,10.2q0,1.78 1.48,4.06T12,19.35ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Zm0-12Z",
      state: "Lagos",
      country: "Nigeria",
    },
  ],

  [
    "github",
    {
      viewBox: "0 -0.5 25 25",
      path: "m12.301 0h.093c2.242 0 4.34.613 6.137 1.68l-.055-.031c1.871 1.094 3.386 2.609 4.449 4.422l.031.058c1.04 1.769 1.654 3.896 1.654 6.166 0 5.406-3.483 10-8.327 11.658l-.087.026c-.063.02-.135.031-.209.031-.162 0-.312-.054-.433-.144l.002.001c-.128-.115-.208-.281-.208-.466 0-.005 0-.01 0-.014v.001q0-.048.008-1.226t.008-2.154c.007-.075.011-.161.011-.249 0-.792-.323-1.508-.844-2.025.618-.061 1.176-.163 1.718-.305l-.076.017c.573-.16 1.073-.373 1.537-.642l-.031.017c.508-.28.938-.636 1.292-1.058l.006-.007c.372-.476.663-1.036.84-1.645l.009-.035c.209-.683.329-1.468.329-2.281 0-.045 0-.091-.001-.136v.007c0-.022.001-.047.001-.072 0-1.248-.482-2.383-1.269-3.23l.003.003c.168-.44.265-.948.265-1.479 0-.649-.145-1.263-.404-1.814l.011.026c-.115-.022-.246-.035-.381-.035-.334 0-.649.078-.929.216l.012-.005c-.568.21-1.054.448-1.512.726l.038-.022-.609.384c-.922-.264-1.981-.416-3.075-.416s-2.153.152-3.157.436l.081-.02q-.256-.176-.681-.433c-.373-.214-.814-.421-1.272-.595l-.066-.022c-.293-.154-.64-.244-1.009-.244-.124 0-.246.01-.364.03l.013-.002c-.248.524-.393 1.139-.393 1.788 0 .531.097 1.04.275 1.509l-.01-.029c-.785.844-1.266 1.979-1.266 3.227 0 .025 0 .051.001.076v-.004c-.001.039-.001.084-.001.13 0 .809.12 1.591.344 2.327l-.015-.057c.189.643.476 1.202.85 1.693l-.009-.013c.354.435.782.793 1.267 1.062l.022.011c.432.252.933.465 1.46.614l.046.011c.466.125 1.024.227 1.595.284l.046.004c-.431.428-.718 1-.784 1.638l-.001.012c-.207.101-.448.183-.699.236l-.021.004c-.256.051-.549.08-.85.08-.022 0-.044 0-.066 0h.003c-.394-.008-.756-.136-1.055-.348l.006.004c-.371-.259-.671-.595-.881-.986l-.007-.015c-.198-.336-.459-.614-.768-.827l-.009-.006c-.225-.169-.49-.301-.776-.38l-.016-.004-.32-.048c-.023-.002-.05-.003-.077-.003-.14 0-.273.028-.394.077l.007-.003q-.128.072-.08.184c.039.086.087.16.145.225l-.001-.001c.061.072.13.135.205.19l.003.002.112.08c.283.148.516.354.693.603l.004.006c.191.237.359.505.494.792l.01.024.16.368c.135.402.38.738.7.981l.005.004c.3.234.662.402 1.057.478l.016.002c.33.064.714.104 1.106.112h.007c.045.002.097.002.15.002.261 0 .517-.021.767-.062l-.027.004.368-.064q0 .609.008 1.418t.008.873v.014c0 .185-.08.351-.208.466h-.001c-.119.089-.268.143-.431.143-.075 0-.147-.011-.214-.032l.005.001c-4.929-1.689-8.409-6.283-8.409-11.69 0-2.268.612-4.393 1.681-6.219l-.032.058c1.094-1.871 2.609-3.386 4.422-4.449l.058-.031c1.739-1.034 3.835-1.645 6.073-1.645h.098-.005zm-7.64 17.666q.048-.112-.112-.192-.16-.048-.208.032-.048.112.112.192.144.096.208-.032zm.497.545q.112-.08-.032-.256-.16-.144-.256-.048-.112.08.032.256.159.157.256.047zm.48.72q.144-.112 0-.304-.128-.208-.272-.096-.144.08 0 .288t.272.112zm.672.673q.128-.128-.064-.304-.192-.192-.32-.048-.144.128.064.304.192.192.32.044zm.913.4q.048-.176-.208-.256-.24-.064-.304.112t.208.24q.24.097.304-.096zm1.009.08q0-.208-.272-.176-.256 0-.256.176 0 .208.272.176.256.001.256-.175zm.929-.16q-.032-.176-.288-.144-.256.048-.224.24t.288.128.225-.224z",
      href: "https://github.com/joseph-ndu",
    },
  ],

  [
    "linkedIn",
    {
      viewBox: "0 0 382 382",
      path: "M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889  C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056  H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806  c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1  s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73  c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079  c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426  c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472  L341.91,330.654L341.91,330.654z",
      href: "https://www.linkedin.com/in/joseph-nduonyi-4a05263a8?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
  ],

  [
    "instagram",
    {
      viewBox: "0 0 551.034 551.034",
      group: `
        <linearGradient id="XMLID_2_" gradientUnits="userSpaceOnUse"
          x1="275.517" y1="4.5714" x2="275.517" y2="549.7202"
          gradientTransform="matrix(1 0 0 -1 0 554)">
          <stop offset="0" style="stop-color:#E09B3D"/>
          <stop offset="0.3" style="stop-color:#C74C4D"/>
          <stop offset="0.6" style="stop-color:#C21975"/>
          <stop offset="1" style="stop-color:#7024C4"/>
        </linearGradient>

        <path fill="url(#XMLID_2_)"
          d="M386.878,0H164.156C73.64,0,0,73.64,0,164.156v222.722c0,90.516,73.64,164.156,164.156,164.156h222.722c90.516,0,164.156-73.64,164.156-164.156V164.156C551.033,73.64,477.393,0,386.878,0z M495.6,386.878c0,60.045-48.677,108.722-108.722,108.722H164.156c-60.045,0-108.722-48.677-108.722-108.722V164.156c0-60.046,48.677-108.722,108.722-108.722h222.722c60.045,0,108.722,48.676,108.722,108.722L495.6,386.878z"/>

        <linearGradient id="XMLID_3_" gradientUnits="userSpaceOnUse"
          x1="275.517" y1="4.5714" x2="275.517" y2="549.7202"
          gradientTransform="matrix(1 0 0 -1 0 554)">
          <stop offset="0" style="stop-color:#E09B3D"/>
          <stop offset="0.3" style="stop-color:#C74C4D"/>
          <stop offset="0.6" style="stop-color:#C21975"/>
          <stop offset="1" style="stop-color:#7024C4"/>
        </linearGradient>

        <path fill="url(#XMLID_3_)"
          d="M275.517,133C196.933,133,133,196.933,133,275.516s63.933,142.517,142.517,142.517S418.034,354.1,418.034,275.516S354.101,133,275.517,133z M275.517,362.6c-48.095,0-87.083-38.988-87.083-87.083s38.989-87.083,87.083-87.083c48.095,0,87.083,38.988,87.083,87.083C362.6,323.611,323.611,362.6,275.517,362.6z"/>

        <linearGradient id="XMLID_4_" gradientUnits="userSpaceOnUse"
          x1="418.306" y1="4.5714" x2="418.306" y2="549.7202"
          gradientTransform="matrix(1 0 0 -1 0 554)">
          <stop offset="0" style="stop-color:#E09B3D"/>
          <stop offset="0.3" style="stop-color:#C74C4D"/>
          <stop offset="0.6" style="stop-color:#C21975"/>
          <stop offset="1" style="stop-color:#7024C4"/>
        </linearGradient>

        <circle fill="url(#XMLID_4_)" cx="418.306" cy="134.072" r="34.149"/>
      `,
      href: "https://www.instagram.com/jizzy.the.programmer?fqnt=NGQ0djU4d3VrMHFi&utm_source=qr",
    },
  ],
]);
