import { handleImgError, imgUrl } from '../utils/helpers';

export default function CategoriesSection({ productsCount, activeCategory, onSelectCategory }) {
  const categories = [
    { key: 'all', img: 'images/littlestu.jpeg', alt: 'Semua', label: 'Semua', sub: `${productsCount} Koleksi` },
    { key: 'girls', img: 'images/alicia.jpeg', alt: 'Girls', label: 'Girls', sub: 'Atasan & Set' },
    { key: 'boys', img: 'images/kania3.jpeg', alt: 'Boys & Unisex', label: 'Boys & Unisex', sub: 'Kemeja & Denim' },
    { key: 'tops', img: 'images/jiwoo2.jpeg', alt: 'Tops', label: 'Tops', sub: 'Kemeja & Blus' },
    { key: 'bottoms', img: 'images/haenim2.jpeg', alt: 'Bottoms', label: 'Bottoms', sub: 'Jeans & Skort' },
    { key: 'setelan', img: 'images/maruset.jpeg', alt: 'Setelan', label: 'Setelan', sub: 'One-Set & Overall' },
  ];

  return (
    <section className="categories" id="categories" aria-label="Kategori produk">
      <div className="section-head">
        <div>
          <p className="section-eyebrow">Eksplorasi Gaya</p>
          <h2>Pilih Berdasarkan Kategori</h2>
        </div>
        <p className="section-note">Klik kategori untuk menyaring katalog di bawah</p>
      </div>

      <ul className="category-scroll" id="categoryScroll">
        {categories.map((cat) => (
          <li key={cat.key}>
            <button
              type="button"
              className="category-item"
              data-filter={cat.key}
              aria-pressed={activeCategory === cat.key}
              onClick={() => onSelectCategory(cat.key, true)}
            >
              <span className="category-ring">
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
