if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("scroll-enter");
      observer.unobserve(entry.target);
    }
  });
  const targets = ".story article, .experience p, .words, .pricing dl div, .credential a";
  for (const element of document.querySelectorAll(targets)) {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  }
}
