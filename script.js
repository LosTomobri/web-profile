const LINKS_FALLBACK = [
  {
    url: 'https://youtube.com/@entreacordesypixeles',
    title: 'Entre Acordes y Píxeles',
    image: './entreacordesypixeles.png',
    description: 'Canal documentativo de musica'
  },
  {
    url: 'https://youtube.com/@tobicaraballo',
    title: 'tobicaraballo_',
    image: './profile.webp',
    description: 'Canal de covers en guitarra'
  },
  {
    url: 'https://github.com/LosTomobri',
    title: 'LosTomobri · GitHub',
    image: './github.webp',
    description: 'Proyectos'
  }
];

function createLinkCard({ url, title, image, description }) {
  const a = document.createElement('a');
  a.className = 'link';
  a.href = url;
  a.target = '_blank';
  a.rel = 'noreferrer noopener';

  const icon = document.createElement('div');
  icon.className = 'link-icon';

  const img = document.createElement('img');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.src = image || './profile.webp';

  icon.appendChild(img);

  const text = document.createElement('div');
  text.className = 'link-text-wrapper';

  const t = document.createElement('div');
  t.className = 'link-title';
  t.textContent = title;

  text.appendChild(t);

  if (description) {
    const meta = document.createElement('div');
    meta.className = 'link-meta';
    meta.textContent = description;
    text.appendChild(meta);
  }

  a.appendChild(icon);
  a.appendChild(text);

  return a;
}

function loadCards() {
  const container = document.getElementById('links');
  container.replaceChildren();

  for (const c of LINKS_FALLBACK) {
    container.appendChild(createLinkCard(c));
  }
}

loadCards();
