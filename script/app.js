import Glassmorphism from "./glassmorphism.js";

const parent_logo_background = new Glassmorphism(
  skill_elem,
  "var(--accent_light_trans)",
  true,
);
parent_logo_background.create_glass_background();

export function show_sec(element) {
  nav.querySelectorAll("a").forEach((elem) => {
    elem.style.backgroundColor = "var(--background)";
    elem.style.borderRadius = "var(--border_radius__medium)";
    elem.style.padding = "calc(var(--gap) / 2)";
  });

  element.style.backgroundColor = "var(--accent_color__light)";
  element.style.padding = "var(--gap) calc(var(--padding) / 1.8)";
}
show_sec(document.querySelector("a[href='#home']"));

export function append_remover(element) {
  const div = create_div();
  div.classList.add("remover");

  document.body.appendChild(div);

  div.style.position = "fixed";
  div.style.top = "0";
  div.style.left = "0";
  div.style.width = "100%";
  div.style.height = "100%";
  div.style.zIndex = "150";

  body.style.overflow = "none";

  const remover_background = new Glassmorphism(
    div,
    "var(--accent_light_trans)",
    false,
  );
  remover_background.create_glass_background();

  div.addEventListener("click", () => {
    element.remove();
    div.remove();
  });
}

export function create_faqs(data) {
  const faq_section = document.createElement("section");
  faq_section.className = "faq";

  const faq_title = document.createElement("h2");
  faq_title.textContent = "Frequently Asked Questions";

  const info = create_div();

  data.forEach(({ question, answer }) => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const description = create_p();

    summary.textContent = question;
    description.textContent = answer;

    details.append(summary, description);
    info.append(details);

    details.style.display = "flex";
    details.style.flexDirection = "column";
    details.style.gap = "calc(var(--gap) / 1.3)";

    summary.style.fontWeight = "600";
  });

  faq_section.append(faq_title, info);

  faq_section.style.display = "flex";
  faq_section.style.flexDirection = "column";
  faq_section.style.position = "fixed";
  faq_section.style.top = "50%";
  faq_section.style.left = "50%";
  faq_section.style.transform = "translate(-50%, -50%)";
  faq_section.style.width = "clamp(300px, 80%, 600px)";
  faq_section.style.padding = "var(--padding)";
  faq_section.style.gap = "var(--gap)";
  faq_section.style.borderRadius = "var(--border_radius__medium)";
  faq_section.style.backgroundColor = "var(--background)";
  faq_section.style.zIndex = "200";

  faq_title.style.fontSize = "var(--font_size_two)";
  faq_title.style.textAlign = "center";

  info.style.display = "flex";
  info.style.flexDirection = "column";
  info.style.gap = "var(--gap)";

  const faq_background = new Glassmorphism(
    faq_section,
    "var(--accent_light)",
    false,
  );
  faq_background.create_glass_background();

  body.appendChild(faq_section);
}

export function create_businessCard(details) {
  const profile_details = details.get("profile");

  const contact_details = [
    details.get("email"),
    details.get("phone"),
    details.get("location"),
  ];

  const social_details = [
    details.get("github"),
    details.get("linkedIn"),
    details.get("instagram"),
  ];

  const svg_width_height = "22px";

  const parent = create_div();
  parent.className = "businessCard_parent";

  const card = create_div();
  card.className = "businessCard";

  const download_button = document.createElement("button");
  download_button.className = "download_button";
  download_button.type = "button";
  download_button.innerHTML = `
    Download
    <svg xmlns="http://www.w3.org/2000/svg" height=${svg_width_height} viewBox="0 -960 960 960" width=${svg_width_height} fill="#e3e3e3"><path d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z"/></svg>
  `;

  const header = document.createElement("h1");
  header.textContent = "DIGITAL IDENTITY CARD";

  const fig = document.createElement("figure");

  const profile_img = document.createElement("img");

  profile_img.src = profile_details.img_src;
  profile_img.alt = profile_details.alt;
  profile_img.draggable = false;

  const caption = create_div();

  const name = document.createElement("h2");
  name.textContent = profile_details.name;

  const role = create_p();
  role.className = "dev_role deem";
  role.textContent = profile_details.role;

  const tagline = create_p();
  tagline.className = "tagline deem";
  tagline.textContent = "Building digital experiences.";

  const contacts = create_div();
  contacts.className = "contacts";

  // appending contacts to the DOM
  const contact_parent = create_div();
  contact_parent.className = "contact_parent";

  for (let i = 0; i < contact_details.length; ++i) {
    const contact_detail = contact_details[i];

    const contact = create_div();
    contact.className = "contact";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("viewBox", contact_detail.viewBox);
    svg.setAttribute("width", svg_width_height);
    svg.setAttribute("height", svg_width_height);
    svg.setAttribute("fill", "var(--font_color)");

    path.setAttribute("d", contact_detail.path);

    const para = create_p();

    const link_href = contact_detail.href;
    const link_text = contact_detail.text;

    if (i === 0) {
      const link = document.createElement("a");

      link.rel = "noopener noreferrer";
      link.href = link_href;
      link.textContent = link_text;

      para.appendChild(link);
    } else if (i === 1) {
      para.innerHTML = `<a href='${link_href[0]}' rel='noopener noreferrer'>${link_text[0]}</a>, <a href='${link_href[1]}' rel='noopener noreferrer' class='contact_link_two'>${link_text[1]}</a>`;
    } else {
      para.textContent = `${contact_detail.state}, ${contact_detail.country}`;
    }

    // style
    [contact, para].forEach((element) => {
      element.style.display = "flex";
      element.style.flexDirection = "row";
    });

    contact.style.gap = "calc(var(--gap) / 1.5)";

    svg.appendChild(path);
    contact.append(svg, para);
    contacts.appendChild(contact);
  }

  // social icons
  const social = create_div();

  const social_tagline = create_p();
  social_tagline.textContent = "Connect with me.";

  const list = document.createElement("ul");

  for (let i = 0; i < social_details.length; i++) {
    const social_detail = social_details[i];

    const list_item = document.createElement("li");

    const link = document.createElement("a");
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    link.href = social_detail.href;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("height", svg_width_height);
    svg.setAttribute("width", svg_width_height);
    svg.setAttribute("fill", "var(--font_color)");
    svg.setAttribute("viewBox", social_detail.viewBox);

    if (i === 1 || i === 0) {
      path.setAttribute("d", social_detail.path);
      svg.appendChild(path);

      if (i === 1) {
        path.style.fill = "#0077B7";
      }
    } else if (i === 2) {
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("id", "XMLID_13_");

      link.href = social_detail.href;

      // Append elements
      group.innerHTML = social_detail.group;
      svg.appendChild(group);
    }

    list.appendChild(list_item);
    list_item.appendChild(link);
    link.prepend(svg);
  }

  // styles
  [parent, card].forEach((element) => {
    element.style.backgroundColor = "var(--background)";
  });

  [parent, card, download_button, fig, contacts, list, social].forEach(
    (element) => {
      element.style.display = "flex";
      element.style.flexDirection = "column";
      element.style.justifyContent = "center";
    },
  );

  [download_button, fig, list, social].forEach((element) => {
    element.style.flexDirection = "row";
  });

  [fig, list].forEach((element) => {
    element.style.gap = "var(--gap)";
  });

  [parent, download_button, fig, social].forEach((element) => {
    element.style.alignItems = "center";
  });

  [header, name, role, tagline, social_tagline].forEach((element) => {
    element.style.textWrap = "nowrap";
  });

  parent.style.position = "fixed";
  parent.style.top = "50%";
  parent.style.left = "50%";
  parent.style.transform = "translate(-50%, -50%)";
  parent.style.borderRadius = "var(--border_radius__medium)";
  parent.style.paddingBottom = "clamp(0.4rem, 2.5vw + 0.5rem, 4rem)";
  parent.style.width = "clamp(300px, 80%, 600px)";
  parent.style.zIndex = "200";
  parent.style.overflow = "hidden";

  card.style.alignItems = "flex-start";
  card.style.gap = "var(--little_padding)";
  card.style.padding = "clamp(0.4rem, 2.5vw + 0.5rem, 4rem)";
  card.style.width = "100%";

  header.style.fontSize = "var(--font_size_three)";
  tagline.style.fontSize = "calc(var(--font_size_three) / 1.2)";

  contacts.style.justifyContent = "flex-start";
  contacts.style.gap = "calc(var(--gap) / 1.5)";

  social.style.justifyContent = "space-between";
  social.style.width = "100%";

  profile_img.style.width = "clamp(6rem, 8vw + 1rem, 13rem)";
  profile_img.style.borderRadius = "var(--border_radius__little)";

  // download button listener
  download_button.addEventListener("click", async () => {
    const canvas = await html2canvas(card, {
      scale: 2,
    });

    const image = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const card_rect = card.getBoundingClientRect();

    const pxToMm = 25.4 / 96;

    const width = card_rect.width * pxToMm;
    const height = card_rect.height * pxToMm;

    const pdf = new jsPDF({
      orientation: width > height ? "landscape" : "portrait",
      unit: "mm",
      format: [width, height],
    });

    pdf.addImage(image, "PNG", 0, 0, width, height);

    const anchors = card.querySelectorAll("a[href]");

    anchors.forEach((anchor) => {
      const rect = anchor.getBoundingClientRect();

      const horizontal_position = (rect.left - card_rect.left) * pxToMm;
      const vertical_position = (rect.top - card_rect.top) * pxToMm;

      const clickable_area_width = rect.width * pxToMm;
      const clickable_area_height = rect.height * pxToMm;

      pdf.link(
        horizontal_position,
        vertical_position,
        clickable_area_width,
        clickable_area_height,
        {
          url: anchor.href,
        },
      );
    });

    pdf.save("jn_digital_id.pdf");

    parent.remove();
    document.querySelector(".remover").remove();
  });

  caption.append(name, role, tagline);
  fig.append(profile_img, caption);

  social.append(social_tagline, list);
  card.append(header, fig, contacts, social);

  parent.append(card, download_button);
  body.appendChild(parent);
}

export function create_div() {
  return document.createElement("div");
}

export function create_p() {
  return document.createElement("p");
}
