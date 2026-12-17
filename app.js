(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const nav = $('[data-nav]');

  const onScroll = () => nav.classList.toggle('solid', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

})();
