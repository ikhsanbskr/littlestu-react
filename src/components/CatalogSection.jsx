import { useState } from 'react';
import { handleImgError, imgUrl } from '../utils/helpers';

const CATEGORY_LABELS = {
  all: 'Semua koleksi',
  girls: 'Girls Collection',
  boys: 'Boys & Unisex',
  tops: 'Atasan & Kemeja',
  bottoms: 'Celana & Rok',
  setelan: 'Setelan & Jumpsuit',
  favorites: 'Produk Favorit Saya',
};

const FILTER_PILLS = [
  { key: 'all', label: 'Semua Koleksi' },
  { key: 'setelan', label: 'Setelan & Jumpsuit' },
  { key: 'tops', label: 'Atasan & Kemeja' },
  { key: 'bottoms', label: 'Celana & Rok' },
  { key: 'boys', label: 'Boys & Unisex' },
  { key: 'favorites', label: '♥ Favorit Saya', isFav: true },
];

function ProductCard({ product, isFav, onToggleFav, onOpenModal }) {
  const colors = product.colors || [];
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [swatchLocked, setSwatchLocked] = useState(false);

  const primaryImgSrc =
    swatchLocked && colors[selectedColorIdx]?.image
      ? imgUrl(colors[selectedColorIdx].image)
      : imgUrl(product.primary_image);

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
    >
      <div className="product-media" onClick={() => onOpenModal(product)}>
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
          height="620"
          onError={handleImgError}
        />

        {product.secondary_image && (
          <img
            className="img-secondary"
            src={imgUrl(product.secondary_image)}
            alt=""
            loading="lazy"
            width="500"
            height="620"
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 20.5s-7.5-4.6-10-9.4C.5 7.6 2.4 4 6 4c2.1 0 3.6 1.1 4.5 2.3l1.5 2 1.5-2C14.4 5.1 15.9 4 18 4c3.6 0 5.5 3.6 4 7.1-2.5 4.8-10 9.4-10 9.4Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="product-cat">
            {product.category_label} · {product.size_note}
          </span>
        </div>
        <h3>{product.name}</h3>
        <p className="product-price">{product.price_label}</p>

        <div className="product-footer">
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

          <a
            href={`#product-${product.slug}`}
            className="btn btn-outline btn-sm js-product-detail"
            onClick={(e) => {
              e.preventDefault();
              onOpenModal(product);
            }}
          >
            Lihat Detail
          </a>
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
      ? `Menampilkan semua produk (${products.length} koleksi)`
      : `Kategori: ${CATEGORY_LABELS[activeCategory] || activeCategory} (${products.length} produk)`;

  return (
    <section className="products" id="new-arrivals" aria-label="Katalog produk">
      <div className="section-head products-head">
        <div>
          <p className="section-eyebrow">Katalog Lengkap</p>
          <h2>Koleksi Pilihan LITTLESTU</h2>
        </div>
        <p className="section-note" id="filterNote" aria-live="polite">
          {filterNoteText}
        </p>
      </div>

      <div className="catalog-toolbar" role="toolbar" aria-label="Penyaring dan pengurutan katalog">
        <div className="filter-pills" id="filterPills">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill.key}
              type="button"
              id={pill.isFav ? 'favFilterPill' : undefined}
              className={`filter-pill${pill.isFav ? ' filter-pill--fav' : ''}${
                activeCategory === pill.key ? ' is-active' : ''
              }`}
              onClick={() => onSelectCategory(pill.key, false)}
            >
              {pill.label}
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
            <option value="default">Pilihan Utama</option>
            <option value="price-asc">Harga: Terendah – Tertinggi</option>
            <option value="price-desc">Harga: Tertinggi – Terendah</option>
            <option value="name-asc">Nama Produk: A – Z</option>
          </select>
        </div>
      </div>

      <div className="product-grid" id="productGrid">
        {products.map((p) => (
          <ProductCard
            key={p.slug}
            product={p}
            isFav={favorites.has(p.slug)}
            onToggleFav={onToggleFav}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>

      <div className="no-results" id="noResults" hidden={products.length !== 0}>
        <p className="no-results-title">Koleksi belum ditemukan</p>
        <p className="no-results-sub">Coba kata kunci lain atau tampilkan kembali seluruh katalog.</p>
        <button type="button" className="btn btn-outline" id="resetFilterBtn" onClick={onResetFilters}>
          Tampilkan Semua Produk
        </button>
      </div>
    </section>
  );
}
