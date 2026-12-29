import { html } from "../lib/html.js";
import { icon, sectionHeading, tagList } from "../lib/components.js";

function renderParagraph(text) {
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return html`<p>${parts.map((part, index) => index % 2 === 1 ? html`<strong>${part}</strong>` : part)}</p>`;
}

const skillCard = ({ group, icon: iconClass, items }) => html`
  <article class="card skill-card" data-reveal>
    <header class="skill-card-header">
      <span class="icon-chip">${icon(iconClass)}</span>
      <h4>${group}</h4>
    </header>
    ${tagList(items)}
  </article>
`;

const certCard = ({ title, icon: iconClass }) => html`
  <article class="card skill-card cert-card" data-reveal>
    <span class="icon-chip">${icon(iconClass)}</span>
    <h4>${title}</h4>
  </article>
`;

export default function renderAbout(section, { about, skills, certifications = [] }) {
  return html`
    <div class="container">
      ${sectionHeading(section.heading)}
      <div class="about-text" data-reveal>
        ${about.paragraphs.map(renderParagraph)}
      </div>
      ${skills.length > 0 &&
      html`
        <h3 class="subheading">Technical skills</h3>
        <div class="skill-grid">${skills.map(skillCard)}</div>
      `}
      ${certifications.length > 0 &&
      html`
        <h3 class="subheading subheading--spaced">Certifications</h3>
        <div class="skill-grid cert-grid">${certifications.map(certCard)}</div>
      `}
    </div>
  `;
}
