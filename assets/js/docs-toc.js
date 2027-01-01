function slugifyHeading(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function initDocsToc() {
  const content = document.querySelector("[data-doc-content]");
  const tocNav = document.querySelector("[data-doc-toc]");
  if (!content || !tocNav) return;

  const headings = [...content.querySelectorAll("h2, h3")];
  if (headings.length === 0) {
    const aside = tocNav.closest("aside");
    if (aside) aside.hidden = true;
    return;
  }

  const usedIds = new Set();
  const list = document.createElement("ul");
  list.className = "space-y-1.5 border-l border-line pl-3 text-[13px]";

  const linksById = new Map();

  for (const heading of headings) {
    if (!heading.id) {
      let baseId = slugifyHeading(heading.textContent || "section");
      let id = baseId;
      let counter = 2;
      while (usedIds.has(id) || document.getElementById(id)) {
        id = `${baseId}-${counter++}`;
      }
      heading.id = id;
    }
    usedIds.add(heading.id);

    const item = document.createElement("li");
    if (heading.tagName === "H3") {
      item.className = "pl-3";
    }

    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent || "";
    link.className =
      "block py-0.5 text-muted transition-colors hover:text-ink data-[active=true]:font-medium data-[active=true]:text-accent-deep";
    item.appendChild(link);
    list.appendChild(item);
    linksById.set(heading.id, link);
  }

  tocNav.appendChild(list);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        for (const link of linksById.values()) {
          link.dataset.active = "false";
        }
        const activeLink = linksById.get(visible.target.id);
        if (activeLink) activeLink.dataset.active = "true";
      },
      { rootMargin: "-72px 0px -70% 0px", threshold: 0.1 }
    );

    for (const heading of headings) {
      observer.observe(heading);
    }
  }
}

function initMobileSidebar() {
  const toggle = document.querySelector("[data-sidebar-toggle]");
  const sidebar = document.querySelector("[data-docs-sidebar]");
  if (!toggle || !sidebar) return;

  toggle.addEventListener("click", () => {
    const isOpen = sidebar.dataset.open === "true";
    sidebar.dataset.open = isOpen ? "false" : "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initDocsToc();
    initMobileSidebar();
  });
} else {
  initDocsToc();
  initMobileSidebar();
}
