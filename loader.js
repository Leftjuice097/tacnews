const e = window.location.pathname.includes("/news/") ? "../" : "./";

let globalNews = `${new Date().getMonth()+1}${new Date().getFullYear()}`
enumerate(globalNews)

class header extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <div class="header">
        <a href="${e}index.html"><img src='${e}/logo.svg'></a>
        <a href="${e}about.html"><span>About</span></a>
        <a href="${e}news.html"><span>News</span></a>
        <a href="${e}news/feed.xml"><span>RSS</span></a>
        </div>
        `;
    }
}
customElements.define("h-r", header)

function enumerate(args) {
    console.log(`<h2><a href="news/sect.html?s=w&v="${args}">r</a></h2>`)
    fetch(`${e}/news/feed${globalNews}.xml`)
    .then(a => a.text())
    .then(b => new DOMParser().parseFromString(b, "text/xml"))
    .then(c => {
        const bro = document.getElementById("tt");
        bro.innerHTML = ``

        if (bro) {
            c.querySelectorAll("item").forEach(i => {
                const y = i.querySelector("title")?.textContent || "n";
                const t1 = i.querySelector("description")?.textContent || "g";
                const t = t1.length > 144 ? `${t1.slice(0, 144)}...`: t1
                const s = slug(y);

                bro.innerHTML += `<div class="newsp">
                <h2><a href="news/sect.html?s=${s}&v=${args}">${y}</a></h2>
                <p>${t}</p>
                <div>`
            })}
    })
}

/*
 * fetch("./news/feed.xml")
 * .then(a => a.text())
 * .then(b => new DOMParser().parseFromString(b, "text/xml"))
 * .then(c => {
 *  const a = document.getElementById("news");
 *  const y = Number(a.dataset.item);
 *  const i = c.querySelectorAll("item")[y]
 *
 *  if (i) {
 *    const r = i.querySelector("pubDate").textContent
 *    let t = ''
 *
 *    if (r) {
 *      const d = new Date(r);
 *      const hh = String(d.getHours()).padStart(2, "0");
 *      const mm = String(d.getMinutes()).padStart(2, "0");
 *      const dayName = d.toLocaleDateString("en-GB", { weekday: "short" });
 *      const dateStr = d.toLocaleDateString("en-GB", {
 *        day: "numeric",
 *        month: "short",
 *        year: "numeric"
 *      });
 *      t = `${hh}:${mm} ${dayName}, ${dateStr}`;
 *    }
 *
 *    const e = i.querySelector("title").textContent;
 *    const f = i.querySelector("description").textContent;
 *    a.innerHTML += `
 *      <div style="display: flex; justify-content: space-between; align-items: flex-end">
 *        <h1 style="font-size: 63px">${e}</h1>
 *        <p style="color: rgba(0,0,0,0.3)">${t}</p>
 *      </div>
 *      <hr>
 *      <p>${f}</p>
 *    `;
 *  }
 * })
 */

function slug(t){
    return t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const brt = new URLSearchParams(window.location.search)
const slu = brt.get("s")
const id = new URLSearchParams(window.location.search).get("v")
fetch(`${e}/news/feed${id}.xml`)
.then(a => a.text())
.then(b => new DOMParser().parseFromString(b, "text/xml"))
.then(c => {
    const n = document.getElementById("new")
    const i = Array.from(c.querySelectorAll("item"))

    const r = i.find(ig => {
        const t = ig.querySelector("title")?.textContent || "";
        return slug(t) === slu;
    })

        if (r) {
        const r2 = r.querySelector("title")?.textContent || "n";
        const r3 = r.querySelector("description")?.textContent || "a";
        const r4 = () => {
        const f = r.querySelector("pubDate")?.textContent || "Fri, 01 Sep 1939 04:44:52 +0100";
            const d = new Date(f);
            const hh = String(d.getHours()).padStart(2, "0");
            const mm = String(d.getMinutes()).padStart(2, "0");
            const nn = d.toLocaleDateString("en-GB", {weekday: "short"});
            const yy = d.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
            return `${hh}:${mm}, ${nn} ${yy}`
        }
        const R = r.querySelector("author")?.textContent || "No author";
        const r5 = R.split(" ")[1].replace(/[()]/g, "")
        document.title = `${r2} - TAC News Central`

        n.innerHTML =
        '<div style="display: flex; justify-content: space-between;">' +
        '<h1>' + r2 + '</h1>' +
        '<p style="color: rgba(0,0,0,0.25)">' + r4() + '</p>' +
        '</div>' +
        '<hr>' +
        '<p>' + r3 + '</p>' +
        '<hr>' +
        '<p style="text-align: right; color: rgba(0,0,0,0.25)">Author: ' + r5 + '</p>' +
        '<p><a href="../news.html">&larr; Back to News</a></p>';
    } else {
        n.innerHTML = `<h1>Not found!</h1>`
    }
})
