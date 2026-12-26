// Startseite: dieselbe App in den Farben dreier erfundener Vereine
{
  const stage = document.querySelector('.stage');
  const picks = [...stage.querySelectorAll('[data-pick]')];
  const file = (shot, club) => `img/${shot}-${club}.webp`;
  const base = stage.querySelector('[data-shot]').getAttribute('src').replace(/img\/.*/, '');
  // Bilder der anderen Vereine erst laden, wenn jemand in ihre Nähe kommt
  const warm = () => picks.forEach((b) => stage.querySelectorAll('[data-shot]').forEach((i) => { new Image().src = base + file(i.dataset.shot, b.dataset.pick); }));
  stage.querySelector('.clubs').addEventListener('pointerenter', warm, { once: true });
  for (const b of picks)
    b.addEventListener('click', () => {
      stage.dataset.club = b.dataset.pick;
      for (const p of picks) p.setAttribute('aria-pressed', String(p === b));
      for (const i of stage.querySelectorAll('[data-shot]')) i.src = base + file(i.dataset.shot, b.dataset.pick);
    });
}
