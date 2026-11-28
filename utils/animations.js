export function initAnimations(root = document) {
  const items = root.querySelectorAll(".project-card, .brand-item, .manifesto");
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(18px)";
    item.style.transition = "opacity .6s ease, transform .6s ease";
    observer.observe(item);
  });
  document.addEventListener("animationend", () => { }, { once: true });
  const style = document.createElement("style");
  style.textContent = ".is-visible{opacity:1!important;transform:translateY(0)!important}";
  document.head.append(style);
}
