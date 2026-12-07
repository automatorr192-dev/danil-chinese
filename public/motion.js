if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.1) continue;
      entry.target.classList.add("scroll-enter");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1 });
  const targets = ".journey div, .experience p, .lesson, .words details, .pricing dl div, .document-frame";
  for (const element of document.querySelectorAll(targets)) {
    if (element.matches(".lesson") || element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  }
}


