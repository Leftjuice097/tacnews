class header extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <div class="header">
          <a href="/tacnews/"><img src='/tacnews/logo.svg'></a>
          <a href="/tacnews/"><span>About</span></a>
          <a href="/tacnews/"><span>News</span></a>
          <a href="/tacnews/news/feed.xml"><span>RSS</span></a>
        </div>
        `;
  }
}
customElements.define("h-r", header)


//
fetch("feed.xml")
.then(a => a.text())
.then(b => new DOMParser().parseFromString(b, "text/xml"))
.then(c => {
  const a = document.getElementById("news");
  const y = Number(a.dataset.item);
  const i = c.querySelectorAll("item")[y]

  if (i) {
    const r = i.querySelector("pubDate").textContent
    let t = ''

    if (r) {
      const d = new Date(r);
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const dayName = d.toLocaleDateString("en-GB", { weekday: "short" });
      const dateStr = d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
      t = `${hh}:${mm} ${dayName}, ${dateStr}`;
    }

    const e = i.querySelector("title").textContent;
    const f = i.querySelector("description").textContent;
    a.innerHTML += `
      <div style="display: flex; justify-content: space-between; align-items: flex-end">
        <h1 style="font-size: 63px">${e}</h1>
        <p style="color: rgba(0,0,0,0.3)">${t}</p>
      </div>
      <hr>
      <p>${f}</p>
    `;
  }
})
//
