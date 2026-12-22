// Marks the contents entry of the section nearest the top of the viewport.
(() => {
  const items = [...document.querySelectorAll(".toc li")];
  const sections = items.map((li) => document.getElementById(li.querySelector("a").hash.slice(1)));
  const update = () => {
    const line = window.innerHeight * 0.3;
    let current = 0;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top <= line) current = i;
    });
    items.forEach((li, i) => li.classList.toggle("is-active", i === current));
  };
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
})();
