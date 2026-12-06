// Tilt the 3D hero and POS graphics toward the pointer; respects reduced motion.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach(function (stage) {
    var max = parseFloat(stage.getAttribute('data-tilt')) || 20;
    var target = stage.querySelector('.tilt, .pos-tilt');
    if (!target) return;
    stage.addEventListener('mousemove', function (e) {
      var r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      target.style.transform = 'rotateY(' + (x * max).toFixed(1) + 'deg) rotateX(' + (-y * max).toFixed(1) + 'deg)';
    });
    stage.addEventListener('mouseleave', function () {
      target.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  });
})();
