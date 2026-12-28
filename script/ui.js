import Glassmorphism from "./glassmorphism.js";
import { create_div, create_p } from "./app.js";

export function append_skills(parent, id) {
  for (let i = 0; i < array_of_skill_logos.length; i++) {
    const logo_properties = array_of_skill_logos[i];

    const div = create_div();
    div.classList.add("logo_parent");
    if (id) {
      div.id = logo_properties.id;
    }

    const img = document.createElement("img");
    img.src = logo_properties.src;
    img.alt = logo_properties.alt;
    img.width = "80px";
    img.height = "80px";
    img.draggable = false;

    const text = create_p();
    text.textContent = logo_properties.text;

    div.appendChild(img);
    div.appendChild(text);

    parent.appendChild(div);

    const logo_background = new Glassmorphism(
      div,
      "var(--accent_light_trans)",
      false,
    );
    logo_background.create_glass_background();
  }
}
append_skills(skills_logo, true);

export function append_projects(parent_element) {
  for (let i = 0; i < array_of_projects.length; i++) {
    const project_properties = array_of_projects[i];

    const project_parent = create_div();
    project_parent.id = project_properties.id;
    project_parent.classList.add("project_parent");

    const img_parent = create_div();
    img_parent.classList.add("img_parent");

    const text_parent = create_div();
    text_parent.classList.add("text_parent");

    const icon = document.createElement("img");
    icon.src = project_properties.src;
    icon.alt = project_properties.alt;
    icon.width = "200px";
    icon.height = "200px";
    icon.draggable = false;

    const name = document.createElement("h3");
    name.textContent = project_properties.name;

    const description = create_p();
    description.textContent = project_properties.desc;

    const a = document.createElement("a");
    a.href = project_properties.href;
    a.textContent = "View Project";
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("viewBox", "0 -960 960 960");
    svg.setAttribute("fill", "var(--font_color)");
    svg.setAttribute("width", "20px");
    svg.setAttribute("height", "20px");
    path.setAttribute(
      "d",
      "M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z",
    );

    svg.appendChild(path);
    a.append(svg);

    img_parent.appendChild(icon);
    text_parent.append(name, description, a);

    project_parent.append(img_parent, text_parent);

    docFrag.append(project_parent);

    parent_element.appendChild(docFrag);

    const prop_background = new Glassmorphism(
      project_parent,
      "var(--accent_light_trans)",
      false,
    );
    prop_background.create_glass_background();
  }
}
append_projects(project_list);
