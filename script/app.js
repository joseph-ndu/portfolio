import Glassmorphism from "./glassmorphism.js";

for (let i = 0; i < array_of_skill_logos.length; i++) {
  const logo_properties = array_of_skill_logos[i];

  const div = document.createElement("div");
  div.classList.add("logo_parent");
  div.id = logo_properties.id;

  const img = document.createElement("img");
  img.src = logo_properties.src;
  img.alt = logo_properties.alt;
  img.draggable = false;

  const text = document.createElement("p");
  text.textContent = logo_properties.text;

  div.appendChild(img);
  div.appendChild(text);

  skills_logo.appendChild(div);

  const logo_background = new Glassmorphism(
    div,
    "var(--accent_light_trans)",
    false,
  );
  logo_background.create_glass_background();
}

for (let i = 0; i < array_of_projects.length; i++) {
  const project_properties = array_of_projects[i];

  const project_parent = document.createElement("div");
  project_parent.id = project_properties.id;
  project_parent.classList.add("project_parent");

  const img_parent = document.createElement("div");
  img_parent.classList.add("img_parent");

  const text_parent = document.createElement("div");
  text_parent.classList.add("text_parent");

  const icon = document.createElement("img");
  icon.src = project_properties.src;
  icon.alt = project_properties.alt;
  icon.draggable = false;

  const name = document.createElement("h3");
  name.textContent = project_properties.name;

  const description = document.createElement("p");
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

  project_list.appendChild(docFrag);

  const prop_background = new Glassmorphism(
    project_parent,
    "var(--accent_light_trans)",
    false,
  );
  prop_background.create_glass_background();
}

const parent_logo_background = new Glassmorphism(
  skill_elem,
  "var(--accent_light_trans)",
  true,
);
parent_logo_background.create_glass_background();

function show_sec(element) {
  nav.querySelectorAll("a").forEach((elem) => {
    elem.style.backgroundColor = "var(--background)";
    elem.style.borderRadius = "var(--border_radius__medium)";
    elem.style.padding = "var(--gap)";
  });

  element.style.backgroundColor = "var(--accent_color__light)";
  element.style.padding = "var(--gap) var(--padding)";
}
show_sec(document.querySelector("a[href='#home']"));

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

const intersection_observer = new IntersectionObserver(
  element => {
    
  }
)