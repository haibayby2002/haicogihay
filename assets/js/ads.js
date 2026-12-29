/* Google AdSense slots for the blog. This is the only file to edit when AdSense is ready.
 *
 * 1. `client` is the publisher ID (the same one is in /ads.txt).
 * 2. After approval, create the ad units in AdSense and paste each data-ad-slot number below.
 *
 * While `client` or a slot number is empty, visitors see nothing and nothing is
 * requested from Google. Add ?adpreview=1 to a page URL to see where ads will go.
 */
const ADS_CONFIG = {
  client: 'ca-pub-7134326915840351',
  slots: {
    'article-top': '',     // "In-article" unit
    'article-middle': '',  // "In-article" unit
    'article-end': '',     // "Display" unit, responsive
    'index-feed': ''       // "Display" unit, responsive
  }
};

const IN_ARTICLE_SLOTS = ['article-top', 'article-middle'];

function createAdSlot(name) {
  const box = document.createElement('div');
  box.className = 'ad-slot';
  box.dataset.ad = name;
  return box;
}

/* Puts ads between sections of a post, never inside a paragraph, list or table.
 * Posts with fewer sections get fewer ads. */
function placeArticleAds(article) {
  const headings = Array.from(article.children).filter(el => el.tagName === 'H2');
  if (headings.length >= 2) headings[1].before(createAdSlot('article-top'));
  if (headings.length >= 5) {
    headings[Math.ceil(headings.length * 0.6)].before(createAdSlot('article-middle'));
  }
}

function initAds() {
  const preview = new URLSearchParams(window.location.search).get('adpreview') === '1';
  let requested = 0;

  document.querySelectorAll('.ad-slot').forEach(box => {
    const name = box.dataset.ad;
    const slotId = ADS_CONFIG.slots[name];

    if (preview) {
      box.classList.add('is-active', 'is-preview');
      box.textContent = `Quảng cáo: ${name}`;
      return;
    }
    if (!ADS_CONFIG.client || !slotId) return;

    const label = document.createElement('span');
    label.className = 'ad-label';
    label.textContent = 'Quảng cáo';

    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.dataset.adClient = ADS_CONFIG.client;
    ins.dataset.adSlot = slotId;
    if (IN_ARTICLE_SLOTS.includes(name)) {
      ins.style.textAlign = 'center';
      ins.dataset.adLayout = 'in-article';
      ins.dataset.adFormat = 'fluid';
    } else {
      ins.dataset.adFormat = 'auto';
      ins.dataset.fullWidthResponsive = 'true';
    }

    box.append(label, ins);
    box.classList.add('is-active');
    (window.adsbygoogle = window.adsbygoogle || []).push({});
    requested += 1;
  });

  if (requested) {
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.client}`;
    document.head.appendChild(script);
  }
}
