import { useState } from 'react';
import { handleImgError, imgUrl } from '../utils/helpers';

const CATEGORY_LABELS = {
  all: 'Semua koleksi',
  girls: 'Perempuan',
  boys: 'Laki-laki & unisex',
  tops: 'Atasan',
  bottoms: 'Bawahan',
  setelan: 'Setelan',
  favorites: 'Favorit saya',
};

const FILTER_TABS = [
  { key: 'all', label: 'Semua' },
  { key: 'setelan', label: 'Setelan' },
  { key: 'tops', label: 'Atasan' },
  { key: 'bottoms', label: 'Bawahan' },
  { key: 'boys', label: 'Unisex' },
  { key: 'favorites', label: 'Favorit saya', isFav: true },
];

function ProductCard({ product, index, isFav, onToggleFav, onOpenModal }) {
  const colors = product.colors || [];
  const sizes = (product.sizes_available || 'S,M,L,2L,3L,4L')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [swatchLocked, setSwatchLocked] = useState(false);

  const primaryImgSrc =
    swatchLocked && colors[selectedColorIdx]?.image
      ? imgUrl(colors[selectedColorIdx].image)
      : imgUrl(product.primary_image);

  const activeColorName = colors[selectedColorIdx]?.name || '';

  const handleSwatchClick = (e, idx) => {
    e.stopPropagation();
    if (colors.length <= 1) return;
    if (colors[idx]?.image) {
      setSwatchLocked(true);
    }
    setSelectedColorIdx(idx);
  };

  return (
    <article
      className={`product-card${swatchLocked ? ' is-swatch-locked' : ''}`}
      data-id={product.slug}
      data-category={product.category}
      data-reveal
      style={{ '--stagger': `${(index % 4) * 55}ms` }}
    >
      <div
        className="product-media"
        onClick={() => onOpenModal(product, { color: activeColorName })}
      >
        {product.badge && (
          <span className={`product-badge ${product.badge_style === 'sage' ? 'product-badge--sage' : ''}`}>
            {product.badge}
          </span>
        )}

        <img
          className="img-primary"
          src={primaryImgSrc}
          alt={product.name}
          loading="lazy"
          width="500"
          height="660"
          onError={handleImgError}
        />

        {product.secondary_image && (
          <img
            className="img-secondary"
            src={imgUrl(product.secondary_image)}
            alt=""
            loading="lazy"
            width="500"
            height="660"
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        )}

        <button
          type="button"
          className="fav-btn"
          aria-label={`Tambahkan ${product.name} ke favorit`}
          aria-pressed={isFav}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFav(product.slug, product.name);
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 20.5s-7.5-4.6-10-9.4C.5 7.6 2.4 4 6 4c2.1 0 3.6 1.1 4.5 2.3l1.5 2 1.5-2C14.4 5.1 15.9 4 18 4c3.6 0 5.5 3.6 4 7.1-2.5 4.8-10 9.4-10 9.4Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="product-quick-bar" onClick={(e) => e.stopPropagation()}>
          <span className="quick-bar-label">Pilih ukuran:</span>
          <div className="quick-size-row">
            {sizes.slice(0, 6).map((sz) => (
              <button
                key={sz}
                type="button"
                className="quick-size-chip"
                onClick={() => onOpenModal(product, { size: sz, color: activeColorName })}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-info">
        <div className="product-top-row">
          <div className="color-dots" role="group" aria-label={`Pilihan warna ${product.name}`}>
            {colors.map((c, cIdx) => (
              <button
                key={`${product.slug}-color-${cIdx}`}
                type="button"
                className={`dot${cIdx === selectedColorIdx ? ' is-active' : ''}`}
                style={{ '--dot': c.hex }}
                title={c.name}
                aria-label={`Pilih warna ${c.name}`}
                onClick={(e) => handleSwatchClick(e, cIdx)}
              />
            ))}
          </div>
          <span className="product-size-tag">{product.size_note}</span>
        </div>

        <h3>
          <a
            href={`#product-${product.slug}`}
            className="product-title-link"
            onClick={(e) => {
              e.preventDefault();
              onOpenModal(product, { color: activeColorName });
            }}
          >
            {product.name}
          </a>
        </h3>

        <div className="product-bottom-row">
          <p className="product-price">{product.price_label}</p>
          <span className="product-cat">{product.category_label}</span>
        </div>
      </div>
    </article>
  );
}

export default function CatalogSection({
  products,
  activeCategory,
  onSelectCategory,
  sortMode,
  onSortChange,
  favorites,
  onToggleFav,
  onOpenModal,
  onResetFilters,
}) {
  const filterNoteText =
    !activeCategory || activeCategory === 'all'
      ? `Menampilkan ${products.length} produk`
      : `${CATEGORY_LABELS[activeCategory] || activeCategory} (${products.length} produk)`;

  return (
    <section className="products" id="new-arrivals" aria-label="Katalog produk">
      <div className="section-head products-head" data-reveal>
        <div>
          <h2>Katalog produk</h2>
        </div>
        <p className="section-note" id="filterNote" aria-live="polite">
          {filterNoteText}
        </p>
      </div>

      <div className="catalog-toolbar" role="toolbar" aria-label="Penyaring dan pengurutan katalog" data-reveal>
        <div className="filter-tabs" id="filterPills">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              id={tab.isFav ? 'favFilterPill' : undefined}
              className={`filter-tab${tab.isFav ? ' filter-tab--fav' : ''}${
                activeCategory === tab.key ? ' is-active' : ''
              }`}
              onClick={() => onSelectCategory(tab.key, false)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="catalog-sort">
          <label htmlFor="sortSelect" className="sort-label">
            Urutkan:
          </label>
          <select
            id="sortSelect"
            className="sort-select"
            aria-label="Urutkan daftar produk"
            value={sortMode}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Pilihan utama</option>
            <option value="price-asc">Harga: terendah</option>
            <option value="price-desc">Harga: tertinggi</option>
            <option value="name-asc">Nama: A – Z</option>
          </select>
        </div>
      </div>

      <div className="product-grid" id="productGrid">
        {products.map((p, idx) => (
          <ProductCard
            key={p.slug}
            product={p}
            index={idx}
            isFav={favorites.has(p.slug)}
            onToggleFav={onToggleFav}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>

      <div className="no-results" id="noResults" hidden={products.length !== 0}>
        <p className="no-results-title">Produk tidak ditemukan</p>
        <p className="no-results-sub">Coba kata kunci lain atau tampilkan semua koleksi.</p>
        <button type="button" className="btn btn-outline" id="resetFilterBtn" onClick={onResetFilters}>
          Tampilkan semua
        </button>
      </div>
    </section>
  );
}
