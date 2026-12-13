const openButton = document.querySelector('#open-letter');
const backButton = document.querySelector('#back-to-cover');
const flowerVeil = document.querySelector('#flower-veil');
const letterPage = document.querySelector('#carta');

function scatterFlowers() {
  flowerVeil.replaceChildren();
  const flowers = ['✿', '✽', '❀', '✾', '❋'];
  for (let index = 0; index < 42; index += 1) {
    const flower = document.createElement('span');
    const angle = (Math.PI * 2 * index) / 42;
    const distance = 35 + Math.random() * 58;
    flower.className = 'bloom';
    flower.textContent = flowers[index % flowers.length];
    flower.style.left = `${50 + Math.cos(angle) * 4}%`;
    flower.style.top = `${50 + Math.sin(angle) * 4}%`;
    flower.style.setProperty('--dx', `${Math.cos(angle) * distance}vw`);
    flower.style.setProperty('--dy', `${Math.sin(angle) * distance}vh`);
    flower.style.setProperty('--dx2', `${Math.cos(angle) * (distance + 35)}vw`);
    flower.style.setProperty('--dy2', `${Math.sin(angle) * (distance + 35)}vh`);
    flower.style.animationDelay = `${Math.random() * 160}ms`;
    flower.style.fontSize = `${24 + Math.random() * 48}px`;
    flowerVeil.append(flower);
  }
}

openButton.addEventListener('click', () => {
  if (!letterPage.hidden) return;
  openButton.disabled = true;
  scatterFlowers();
  flowerVeil.classList.remove('active');
  // Reinicia la animación para que también funcione si se vuelve a la portada.
  void flowerVeil.offsetWidth;
  flowerVeil.classList.add('active');

  window.setTimeout(() => {
    letterPage.hidden = false;
    letterPage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.querySelector('#letter-title').focus({ preventScroll: true });
    openButton.disabled = false;
  }, 1550);
});

backButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.setTimeout(() => openButton.focus({ preventScroll: true }), 450);
});

document.querySelector('#letter-title').setAttribute('tabindex', '-1');
