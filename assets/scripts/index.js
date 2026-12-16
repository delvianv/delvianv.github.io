(() => {
  const links = [
    {
      href: "mailto:delvian.valentine@gmail.com",
      title: "delvian.valentine@gmail.com",
      label: "Email Delvian Valentine",
      icon: "envelope",
      navClass: "btn btn-warning me-2 icon-link",
      heroClass: "btn btn-primary btn-lg px-4",
    },
    {
      href: "https://www.linkedin.com/in/delvian/",
      title: "@delvian",
      label: "LinkedIn profile",
      icon: "linkedin",
      navClass: "btn btn-outline-light me-2 icon-link",
      heroClass: "btn btn-outline-secondary btn-lg px-4",
    },
    {
      href: "https://twitter.com/delvianv",
      title: "@delvianv",
      label: "X profile",
      icon: "twitter-x",
      navClass: "btn btn-outline-light me-2 icon-link",
      heroClass: "btn btn-outline-secondary btn-lg px-4",
    },
    {
      href: "https://web.facebook.com/delvian.valentine",
      title: "@delvian.valentine",
      label: "Facebook profile",
      icon: "facebook",
      navClass: "btn btn-outline-light me-2 icon-link",
      heroClass: "btn btn-outline-secondary btn-lg px-4",
    },
    {
      href: "tel:+27626787400",
      title: "+27 (0)62 678 7400",
      label: "WhatsApp / phone",
      icon: "whatsapp",
      navClass: "btn btn-outline-light icon-link",
      heroClass: "btn btn-outline-secondary btn-lg px-4",
    },
  ];

  function render(targetId, key, size) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = links
      .map(
        (l) => `
          <a href="${l.href}" title="${l.title}" aria-label="${l.label}" class="${l[key]}">
            <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" fill="currentColor" class="bi bi-${l.icon}" aria-hidden="true" focusable="false"><use href="#icon-${l.icon}"></use></svg>
          </a>`,
      )
      .join("");
  }

  render("nav-contacts", "navClass", 16);
  render("hero-contacts", "heroClass", 32);
})();
