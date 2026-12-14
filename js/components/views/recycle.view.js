export function renderRecycleView(container, recycleData) {
  container.innerHTML = `
    <div class="w11-banner">
      <span class="w11-badge">${recycleData.eyebrow}</span>
      <h1>${recycleData.title}</h1>
      <ul style="padding-left:18px;margin:8px 0 0;color:var(--text-2);font-size:13px;">
        ${recycleData.items.map((item) => `<li style="margin-bottom:6px;">${item}</li>`).join("")}
      </ul>
    </div>
  `;
}
