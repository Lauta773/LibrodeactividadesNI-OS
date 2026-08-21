(() => {
  const checkout = "https://pay.hotmart.com/A107105495F?checkoutMode=10";
  const links = document.querySelectorAll('a[href^="https://pay.hotmart.com/"]');

  links.forEach((link) => {
    link.href = checkout;
    link.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "InitiateCheckout", {
          content_name: "Mi primer libro de actividades",
          value: 9.99,
          currency: "USD",
        });
      }
    });
  });

  const sticky = document.querySelector(".mobile-sticky");
  const updateSticky = () => sticky?.classList.toggle("visible", window.scrollY > 720);
  updateSticky();
  window.addEventListener("scroll", updateSticky, { passive: true });

  const pageButtons = [...document.querySelectorAll(".page-card")];
  const pages = pageButtons.map((button) => {
    const image = button.querySelector("img");
    return {
      src: image?.getAttribute("src") ?? "",
      alt: image?.getAttribute("alt") ?? "Página del eBook",
      label: button.querySelector("span")?.childNodes[0]?.textContent?.trim() ?? "Actividad",
    };
  });
  let current = 0;
  let lightbox;

  const close = () => {
    lightbox?.remove();
    lightbox = undefined;
    document.body.style.overflow = "";
  };

  const render = () => {
    if (!lightbox) return;
    const page = pages[current];
    const image = lightbox.querySelector("figure img");
    image.src = page.src;
    image.alt = page.alt;
    lightbox.querySelector("figcaption").textContent = `${page.label} · Página real del eBook`;
  };

  const move = (amount) => {
    current = (current + amount + pages.length) % pages.length;
    render();
  };

  const open = (index) => {
    current = index;
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML = '<button class="lightbox-close" aria-label="Cerrar vista ampliada">×</button><button class="lightbox-arrow prev" aria-label="Página anterior">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-arrow next" aria-label="Página siguiente">›</button>';
    document.body.appendChild(lightbox);
    document.body.style.overflow = "hidden";
    render();
    lightbox.querySelector(".lightbox-close").addEventListener("click", close);
    lightbox.querySelector(".prev").addEventListener("click", (event) => { event.stopPropagation(); move(-1); });
    lightbox.querySelector(".next").addEventListener("click", (event) => { event.stopPropagation(); move(1); });
    lightbox.querySelector("figure").addEventListener("click", (event) => event.stopPropagation());
    lightbox.addEventListener("click", close);
  };

  pageButtons.forEach((button, index) => button.addEventListener("click", () => open(index)));
  document.addEventListener("keydown", (event) => {
    if (!lightbox) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  });
})();
