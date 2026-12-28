import {
  show_sec,
  append_remover,
  create_faqs,
  create_businessCard,
  create_div,
} from "./app.js";
import { append_skills, append_projects } from "./ui.js";

nav.addEventListener("click", (event) => {
  const target = event.target;

  if (target.matches("a[href='#home']")) {
    show_sec(document.querySelector("a[href='#home']"));
  } else if (target.matches("a[href='#about']")) {
    show_sec(document.querySelector("a[href='#about']"));
  } else if (target.matches("a[href='#skills']")) {
    show_sec(document.querySelector("a[href='#skills']"));
  } else if (target.matches("a[href='#projects']")) {
    show_sec(document.querySelector("a[href='#projects']"));
  } else if (target.matches("a[href='#contact']")) {
    show_sec(document.querySelector("a[href='#contact']"));
  }
});

view_skills.addEventListener("click", () => {
  const parent_elem = create_div();
  parent_elem.id = "appended_skills_parent";

  const header = document.createElement("h1");
  header.textContent = "My skills";

  const skill_elem = create_div();
  skill_elem.className = "appended_skills";
  append_skills(skill_elem, false);

  docFrag.append(header, skill_elem);
  parent_elem.append(docFrag);
  body.appendChild(parent_elem);

  append_remover(parent_elem);
});

view_all_projects.addEventListener("click", () => {
  const parent_elem = create_div();
  parent_elem.id = "appended_projects_parent";

  const header = document.createElement("h1");
  header.textContent = "My projects";

  const project_elem = create_div();
  project_elem.className = "appended_projects";
  append_projects(project_elem);

  docFrag.append(header, project_elem);
  parent_elem.append(docFrag);
  body.appendChild(parent_elem);

  append_remover(parent_elem);
});

view_businessCard.addEventListener("click", () => {
  create_businessCard(contact_details);
  append_remover(document.querySelector(".businessCard_parent"));
});

faq_button.addEventListener("click", () => {
  create_faqs(faq_data);
  append_remover(document.querySelector(".faq"));
});
