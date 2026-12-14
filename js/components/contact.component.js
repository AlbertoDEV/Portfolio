export class ContactComponent {
  constructor(hostEl, footerEl) {
    this.hostEl = hostEl;
    this.footerEl = footerEl;
  }

  render(contactData, brandName) {
    const isValidUrl = contactData.linkedinUrl.startsWith("http");
    const actionHtml = isValidUrl
      ? `<a class="btn btn-primary" href="${contactData.linkedinUrl}" target="_blank" rel="noopener noreferrer">${contactData.linkedinLabel}</a>`
      : `<p><strong>Enlace de LinkedIn:</strong> ${contactData.linkedinUrl}</p>`;

    this.hostEl.innerHTML = `
      <div id="contacto" class="container section-wrapper">
        <div class="contact-card">
          <span class="section-eyebrow">${contactData.eyebrow}</span>
          <h2 id="contact-heading" class="section-title">${contactData.title}</h2>
          <p>${contactData.description}</p>
          ${actionHtml}
        </div>
      </div>
    `;

    this.footerEl.innerHTML = `
      <div class="container">
        <p>${brandName} · Construido en HTML, CSS y JS puro modular · ${contactData.linkedinUrl}</p>
      </div>
    `;
  }
}
