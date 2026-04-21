async function loadSVGs() {
  const icons = document.querySelectorAll('.svg-icon');

  for (const el of icons) {
    const url = el.dataset.src;

    try {
      const res = await fetch(url);
      const text = await res.text();

      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(text, "image/svg+xml");
      const svg = svgDoc.querySelector("svg");

      // carry over classes
      svg.classList.add(...el.classList);
      svg.removeAttribute("data-src");

      el.replaceWith(svg);
    } catch (e) {
      console.error("SVG load failed:", url, e);
    }
  }
}