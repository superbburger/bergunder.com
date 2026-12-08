/*
 * <site-nav current="home|film|albums">
 *
 * The shared icon nav used in the header bar of every page. Markup and styles
 * live only here; pages include this script in <head> (no defer, so the nav
 * renders with the first paint) and drop in the element.
 */
(function () {
  const ICON = (body) =>
    `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${body}</svg>`;

  const LINKS = [
    {
      key: "home",
      href: "/",
      label: "All works",
      icon: ICON(
        '<rect x="3" y="4" width="18" height="12" rx="1.5" />' +
          '<path d="M12 16v4M8 20h8" stroke-linecap="round" />'
      ),
    },
    {
      key: "film",
      href: "/photography/",
      label: "35mm film archive",
      title: "35mm",
      icon: ICON(
        '<rect x="3" y="6" width="10" height="15" rx="1.5" />' +
          '<path d="M6 6V3h4v3" stroke-linejoin="round" />' +
          '<path d="M13 8h8v10h-8" stroke-linejoin="round" />' +
          '<path d="M16 11h0M19 11h0M16 15h0M19 15h0" stroke-linecap="round" />'
      ),
    },
    {
      key: "albums",
      href: "/albums/",
      label: "Albums",
      icon: ICON(
        '<path d="M4 15v-3a8 8 0 0 1 16 0v3" stroke-linecap="round" />' +
          '<rect x="3" y="14" width="4" height="7" rx="1.5" />' +
          '<rect x="17" y="14" width="4" height="7" rx="1.5" />'
      ),
    },
  ];

  const CSS = `
    site-nav {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    site-nav a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 2rem;
      color: #666666;
      text-decoration: none;
    }
    site-nav a[aria-current="page"] {
      color: #333333;
    }
    site-nav a:hover {
      opacity: 0.8;
    }
    site-nav svg {
      display: block;
    }
    @media screen and (max-width: 480px) {
      site-nav {
        gap: 0.75rem;
      }
    }`;

  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  class SiteNav extends HTMLElement {
    connectedCallback() {
      const current = this.getAttribute("current");
      this.setAttribute("role", "navigation");
      this.setAttribute("aria-label", "Site");
      this.innerHTML = LINKS.map(
        (link) =>
          `<a href="${link.href}" aria-label="${link.label}" title="${link.title || link.label}"` +
          `${link.key === current ? ' aria-current="page"' : ""}>${link.icon}</a>`
      ).join("");
    }
  }

  customElements.define("site-nav", SiteNav);
})();
