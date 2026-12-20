/* ============================================================
   FARFROM CREATIVE STUDIOS — shared site script
   - Injects the nav header + contact footer on every page
   ============================================================ */

const SITE = {
  name: "FarFrom Creative Studios",
  email: "farfrom801@gmail.com",
  phone: "8013904429",
  phoneDisplay: "(801) 390-4429",
  instagram: "https://www.instagram.com/farfromslc/",
  instagramHandle: "@farfromslc",
};

const NAV = [
  { href: "/rentals",     label: "Rentals" },
  { href: "/gigs",        label: "Live" },
  { href: "/photography", label: "Photography" },
  { href: "/studio",      label: "Studio" },
];

/* normalize a path or href to a bare slug so the current page matches
   whether the URL is clean (/rentals), legacy (/rentals.html), or root (/) */
const slug = (p) => p.replace(/^\//, "").replace(/\.html$/, "").replace(/\/$/, "");
const here = slug(location.pathname);

/* ---------- header ---------- */
function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  const links = NAV.map((n) => {
    const current = slug(n.href) === here ? ' aria-current="page"' : "";
    return `<li><a href="${n.href}"${current}>${n.label}</a></li>`;
  }).join("");

  mount.innerHTML = `
    <header class="site-header">
      <nav class="nav wrap" aria-label="Primary">
        <a class="brand" href="/">
          <img src="/assets/logo.jpg" alt="" />
          <span class="brand-name">FarFrom&nbsp;Creative&nbsp;Studios</span>
        </a>
        <button class="nav-toggle" aria-label="Menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
            <path d="M3 6h18M3 12h18M3 18h18"/>
          </svg>
        </button>
        <ul class="nav-links" id="nav-links">${links}</ul>
      </nav>
    </header>`;

  const toggle = mount.querySelector(".nav-toggle");
  const list = mount.querySelector("#nav-links");
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  list.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => list.classList.remove("open"))
  );
}

/* ---------- contact footer (quote button + site footer) ---------- */
function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;

  mount.innerHTML = `
    <section class="contact section" id="contact">
      <div class="wrap">
        <div class="contact__grid reveal">
          <button class="btn" type="button" data-open-form>Create With Us</button>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="wrap">
        <small>© <span id="yr"></span> ${SITE.name}. All rights reserved.</small>
        <div class="social">
          <a class="footer-call" href="tel:+1${SITE.phone}">Call</a>
          <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
          <a href="mailto:${SITE.email}">Email</a>
          <a href="#top" data-scroll-top>Back to top</a>
        </div>
      </div>
    </footer>

    <dialog class="project-modal" id="project-modal" aria-labelledby="pm-title">
      <button class="project-modal__close" type="button" aria-label="Close" data-close-form>&times;</button>
      <h2 id="pm-title">Start Your Next Project</h2>
      <p class="project-modal__sub">Tell us a little about yourself and your project.</p>
      <form class="project-form" name="create-with-us" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>
        <input type="hidden" name="form-name" value="create-with-us" />
        <p hidden><label>Leave blank <input name="bot-field" /></label></p>
        <div class="form-field"><label for="pf-name">Name</label>
          <input id="pf-name" name="name" type="text" autocomplete="name" required /></div>
        <div class="form-field"><label for="pf-email">Email</label>
          <input id="pf-email" name="email" type="email" autocomplete="email" required /></div>
        <div class="form-field"><label for="pf-phone">Phone</label>
          <input id="pf-phone" name="phone" type="tel" autocomplete="tel" placeholder="+1 555-555-5555" /></div>
        <div class="form-field"><label for="pf-company">Company</label>
          <input id="pf-company" name="company" type="text" autocomplete="organization" /></div>
        <div class="form-field"><label for="pf-message">Project</label>
          <textarea id="pf-message" name="message" placeholder="Tell us about your project..." required></textarea></div>
        <button class="btn" type="submit">Submit</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </dialog>`;

  mount.querySelector("#yr").textContent = String(new Date().getFullYear());
  wireProjectForm();
}

/* ---------- "Create With Us" pop-up form (Netlify Forms) ---------- */
function wireProjectForm() {
  const modal = document.getElementById("project-modal");
  const form = modal.querySelector("form");
  const status = form.querySelector(".form-status");

  // the footer button, nav "Contact", and every on-page "#contact" button open the form
  document.addEventListener("click", (e) => {
    const topper = e.target.closest('[data-scroll-top]');
    if (topper) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const opener = e.target.closest('[data-open-form], a[href="#contact"]');
    if (!opener) return;
    e.preventDefault();
    document.querySelector(".nav-links.open")?.classList.remove("open");
    modal.showModal();
  });
  modal.querySelector("[data-close-form]").addEventListener("click", () => modal.close());

  // direct link: any page URL ending in #create opens the form on arrival (e.g. farfrom.../#create)
  const openFromHash = () => { if (location.hash === "#create" && !modal.open) modal.showModal(); };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  modal.addEventListener("close", () => {
    if (location.hash === "#create") history.replaceState(null, "", location.pathname + location.search);
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // click backdrop

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    const data = new FormData(form);
    if (!data.get("name").trim()) return fail(status, "Please add your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.get("email").trim())) return fail(status, "Please add a valid email.");
    if (!data.get("message").trim()) return fail(status, "Please tell us a little about your project.");

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.className = "form-status is-ok";
      status.textContent = "Thanks! We got it and will be in touch soon.";
    } catch (err) {
      fail(status, "Something went wrong. Email us at " + SITE.email);
    } finally {
      btn.disabled = false;
      btn.textContent = "Submit";
    }
  });
}
function fail(el, msg) { el.className = "form-status is-err"; el.textContent = msg; }

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !els.length) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initReveal();
});
