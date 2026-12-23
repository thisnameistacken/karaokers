(function () {
  var hero = document.querySelector('.hero');
  var nonBreakingAfterPreposition = /\b(и|в|во|с|со|к|ко|у|о|об|от|до|за|на|по|из|не|ни|а|для|без|при|про|через|между)[ \t]+/gi;

  document.querySelectorAll('.intro__title, .repertoire__title, .track__name, .intro__copy').forEach(function (container) {
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    var textNodes = [];
    var node;

    while ((node = walker.nextNode())) {
      textNodes.push(node);
    }

    textNodes.forEach(function (textNode) {
      textNode.nodeValue = textNode.nodeValue.replace(nonBreakingAfterPreposition, '$1\u00a0');
    });
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(function (element) {
    observer.observe(element);
  });

  function resizeHero() {
    if (hero) {
      hero.style.height = window.innerHeight + 'px';
    }
  }

  resizeHero();
  window.addEventListener('resize', resizeHero, { passive: true });
}());
