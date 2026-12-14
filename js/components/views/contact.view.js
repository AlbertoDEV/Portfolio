export function renderContactView(container, contactData) {
  const isUrl = contactData.linkedinUrl.startsWith("http");
  const cta = isUrl
    ? `<a class="w11-btn is-accent" href="${contactData.linkedinUrl}" target="_blank" rel="noopener noreferrer">${contactData.linkedinLabel}</a>`
    : `<p style="font-weight:600;color:var(--win-blue);margin:0;">${contactData.linkedinLabel}</p>`;

  container.innerHTML = `
    <div class="w11-banner">
      <span class="w11-badge">${contactData.eyebrow}</span>
      <h1>${contactData.title}</h1>
      <p>${contactData.description}</p>
      ${cta}
    </div>
  `;
}
