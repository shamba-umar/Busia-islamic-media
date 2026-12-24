document.addEventListener("DOMContentLoaded", () => {
  const currentPage = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");

  document.querySelectorAll("a.nav-link, a.dropdown-item, .navbar-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href !== "#" && href.split(/[?#]/)[0] === currentPage) {
      link.classList.add("active");
    }
  });

  if (!document.querySelector(".site-footer") && !document.querySelector("footer")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <a href="/index.html">Eastern Islamic Media</a>
      <p>Knowledge, guidance and service for the community.</p>
    `;
    document.body.appendChild(footer);
  }
});
