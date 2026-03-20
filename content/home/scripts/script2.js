(function() {
  const mainSlides = document.querySelectorAll('#aboutSliderMain .about-slide');
  const thumbSlides = document.querySelectorAll('#aboutSliderThumb .about-thumb-slide');
  if (!mainSlides.length || !thumbSlides.length) return;
  let idx = 0;
  function showSlide(next) {
    mainSlides.forEach((slide, i) => slide.classList.toggle('active', i === next));
    thumbSlides.forEach((slide, i) => slide.classList.toggle('active', i === ((next + 1) % thumbSlides.length)));
  }
  setInterval(() => {
    idx = (idx + 1) % mainSlides.length;
    showSlide(idx);
  }, 3200);
})();