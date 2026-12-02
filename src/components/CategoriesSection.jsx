import { handleImgError, imgUrl } from '../utils/helpers';

export default function CategoriesSection({ productsCount, activeCategory, onSelectCategory }) {
  const featuredCats = [
    { key: 'girls', img: 'images/alicia.jpeg', alt: 'Perempuan', label: 'Perempuan', sub: 'Atasan & setelan' },
    { key: 'boys', img: 'images/kania3.jpeg', alt: 'Laki-laki & unisex', label: 'Laki-laki & unisex', sub: 'Kemeja & denim' },
  ];

  const compactCats = [
    { key: 'all', img: 'images/littlestu.jpeg', alt: 'Semua', label: 'Semua', sub: `${productsCount} koleksi` },
    { key: 'tops', img: 'images/jiwoo2.jpeg', alt: 'Atasan', label: 'Atasan', sub: 'Kemeja & blus' },
    { key: 'bottoms', img: 'images/haenim2.jpeg', alt: 'Bawahan', label: 'Bawahan', sub: 'Jeans & skort' },
    { key: 'setelan', img: 'images/maruset.jpeg', alt: 'Setelan', label: 'Setelan', sub: 'One-set & overall' },
  ];

  const allMobileCats = [...featuredCats, ...compactCats];

  return (
    <section className="categories" id="categories" aria-label="Kategori produk">
      <div className="section-head" data-reveal>
        <div>
          <h2>Pilih kategori</h2>
        </div>
      </div>

      {/* Desktop Asymmetric 12-Col Bento */}
      <div className="category-bento" id="categoryScroll">
        {featuredCats.map((cat, idx) => (
          <button
            key={cat.key}
            type="button"
            className={`category-bento-hero category-bento-hero--${idx === 0 ? 'wide' : 'tall'}`}
            data-filter={cat.key}
            aria-pressed={activeCategory === cat.key}
            data-reveal
            style={{ '--stagger': `${idx * 60}ms` }}
            onClick={() => onSelectCategory(cat.key, true)}
          >
            <img src={imgUrl(cat.img)} alt={cat.alt} loading="lazy" onError={handleImgError} />
            <div className="category-bento-overlay">
              <span className="category-bento-sub">{cat.sub}</span>
              <span className="category-bento-title">{cat.label} →</span>
            </div>
          </button>
        ))}

        {compactCats.map((cat, idx) => (
          <button
            key={cat.key}
            type="button"
            className="category-bento-card"
            data-filter={cat.key}
            aria-pressed={activeCategory === cat.key}
            data-reveal
            style={{ '--stagger': `${(idx + 2) * 55}ms` }}
            onClick={() => onSelectCategory(cat.key, true)}
          >
            <span className="category-thumb">
              <img src={imgUrl(cat.img)} alt={cat.alt} loading="lazy" onError={handleImgError} />
            </span>
            <span className="category-label">{cat.label}</span>
            <span className="category-sub">{cat.sub}</span>
          </button>
        ))}
      </div>

      {/* Mobile Horizontal Snap Strip */}
      <ul className="category-scroll">
        {allMobileCats.map((cat) => (
          <li key={`m-${cat.key}`}>
            <button
              type="button"
              className="category-item"
              data-filter={cat.key}
              aria-pressed={activeCategory === cat.key}
              onClick={() => onSelectCategory(cat.key, true)}
            >
              <span className="category-thumb">
                <img src={imgUrl(cat.img)} alt={cat.alt} loading="lazy" onError={handleImgError} />
              </span>
              <span className="category-label">{cat.label}</span>
              <span className="category-sub">{cat.sub}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
