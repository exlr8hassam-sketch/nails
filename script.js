// ============================================
// THE NAILS HUB — mockup site behaviour
// ============================================

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

navToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ---- Simple inline SVG icon set for product thumbnails (no external images needed) ----
const thumbIcons = {
  frenchTip: `<svg viewBox="0 0 100 100"><path d="M40 85 L40 40 C40 10, 60 10, 60 40 L60 85 Z" fill="#FCE4EC" /><path d="M40 40 C40 10, 60 10, 60 40 L60 45 C50 35, 40 45, 40 45 Z" fill="#FFFFFF" opacity="0.9"/></svg>`,
  solidColor: `<svg viewBox="0 0 100 100"><path d="M40 85 L40 40 C40 15, 60 15, 60 40 L60 85 Z" fill="#D81B60" opacity="0.9"/></svg>`,
  rhinestone: `<svg viewBox="0 0 100 100"><path d="M38 85 L38 40 C38 10, 62 10, 62 40 L62 85 Z" fill="#1A1A1A" opacity="0.95"/><circle cx="50" cy="25" r="2.5" fill="#FFFFFF" opacity="0.8"/><circle cx="46" cy="35" r="1.5" fill="#FFFFFF" opacity="0.8"/><circle cx="54" cy="45" r="2" fill="#FFFFFF" opacity="0.8"/><circle cx="50" cy="55" r="1.5" fill="#FFFFFF" opacity="0.8"/></svg>`,
  accent: `<svg viewBox="0 0 100 100"><path d="M40 85 L40 40 C40 10, 60 10, 60 40 L60 85 Z" fill="#F8C8D8" opacity="0.9"/><path d="M40 30 Q50 50 60 30 Q50 40 40 30" fill="#D81B60" opacity="0.8"/></svg>`,
};

// ---- Product data (mockup catalogue, mirrors what's visible on the brand's Instagram) ----
const products = [
  { name: 'Classic French Tips', tag: 'Almond', price: 'From Rs. 2,500', icon: 'frenchTip' },
  { name: 'Midnight Sparkle', tag: 'Stiletto', price: 'From Rs. 3,200', icon: 'rhinestone' },
  { name: 'Soft Pink Solid', tag: 'Square', price: 'From Rs. 2,000', icon: 'solidColor' },
  { name: 'Cherry Accent', tag: 'Almond', price: 'From Rs. 2,800', icon: 'accent' },
  { name: 'White Swirls', tag: 'Almond', price: 'From Rs. 3,000', icon: 'frenchTip' },
  { name: 'Deep Maroon', tag: 'Coffin', price: 'From Rs. 2,200', icon: 'solidColor' },
  { name: 'Diamond Edge', tag: 'Coffin', price: 'From Rs. 3,500', icon: 'rhinestone' },
  { name: 'Blush Ombre', tag: 'Square', price: 'From Rs. 2,600', icon: 'accent' },
];

const productGrid = document.getElementById('productGrid');

products.forEach((p) => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-thumb" style="background:var(--cream-soft);">
      ${thumbIcons[p.icon]}
      <span class="product-badge">${p.tag}</span>
    </div>
    <div class="product-info">
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
    </div>
  `;
  productGrid.appendChild(card);
});

// ---- Reviews (mockup testimonials in the brand's voice) ----
const reviews = [
  {
    stars: '★★★★★',
    text: "Ordered a custom set for a wedding and the sizing was perfect. Took about a week but every detail was worth the wait.",
    name: '@ayesha.styles',
  },
  {
    stars: '★★★★★',
    text: 'My french tips fit exactly as discussed over DM. Strong hold, no bending anywhere. Already planning my next order.',
    name: '@zaraonline_',
  },
  {
    stars: '★★★★☆',
    text: 'The rhinestone set looked even better in person. Shipping to Lahore took a few extra days but it was packed really carefully.',
    name: '@maliha.k',
  },
];

const reviewTrack = document.getElementById('reviewTrack');
reviews.forEach((r) => {
  const card = document.createElement('div');
  card.className = 'review-card';
  card.innerHTML = `
    <div class="review-stars">${r.stars}</div>
    <p>"${r.text}"</p>
    <div class="review-name">${r.name}</div>
  `;
  reviewTrack.appendChild(card);
});

// ---- Scroll-triggered signature underline reveal ----
const underlines = document.querySelectorAll('.yarn-underline-wrap');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

underlines.forEach((el) => observer.observe(el));

// ---- WhatsApp / Instagram CTA wiring (placeholder numbers/handles — swap in real client info) ----
const WHATSAPP_NUMBER = '923000000000'; // placeholder — replace with The Nails Hub's real WhatsApp number
const INSTAGRAM_HANDLE = 'nailshub_pk';

const waBtn = document.getElementById('waBtn');
if (waBtn) {
  waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to ask about ordering press on nails.")}`;
  waBtn.target = '_blank';
  waBtn.rel = 'noopener';
}

const igBtn = document.getElementById('igBtn');
if (igBtn) {
  igBtn.href = `https://instagram.com/${INSTAGRAM_HANDLE}`;
  igBtn.target = '_blank';
  igBtn.rel = 'noopener';
}
