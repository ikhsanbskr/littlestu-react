import { handleImgError, imgUrl } from '../utils/helpers';

const GALLERY_ITEMS = [
  { img: 'images/jiwoo2.jpeg', slug: 'jiwoo-shirt', label: 'Jiwoo Shirt' },
  { img: 'images/haenim2.jpeg', slug: 'haenim-jeans', label: 'Haenim Jeans' },
  { img: 'images/zula2.jpeg', slug: 'zula-tops', label: 'Zula Tops' },
  { img: 'images/clarisa2.jpeg', slug: 'clarisa-top', label: 'Clarisa Top' },
  { img: 'images/kania3.jpeg', slug: 'kania-jeans', label: 'Kania Jeans' },
  { img: 'images/grey2.jpeg', slug: 'grey-skort', label: 'Grey Skort' },
];

const ORDER_STEPS = [
  { title: 'Pilih model & ukuran', desc: 'Cek detail warna atau gunakan kalkulator ukuran.' },
  { title: 'Pesan lewat kanal resmi', desc: 'Checkout di Shopee, TikTok Shop, atau WhatsApp.' },
  { title: 'Dikirim di hari yang sama', desc: 'Konfirmasi sebelum pukul 15.00 WIB langsung diproses.' },
];

export default function StyleGallerySection({ onOpenProductBySlug }) {
  return (
    <section className="gallery-section" id="style-gallery" aria-label="Detail kain dan cara pesan">
      <div className="section-head" data-reveal>
        <div>
          <h2>Detail kain &amp; galeri gaya</h2>
        </div>
        <p className="section-note">Klik foto untuk melihat detail produk</p>
      </div>

      <div className="gallery-mosaic">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={`${item.slug}-${idx}`}
            type="button"
            className={`gallery-tile${idx === 0 ? ' gallery-tile--feature' : ''}`}
            data-reveal-img
            style={{ '--stagger': `${idx * 55}ms` }}
            onClick={() => onOpenProductBySlug(item.slug)}
          >
            <img src={imgUrl(item.img)} alt={item.label} loading="lazy" onError={handleImgError} />
            <span className="gallery-tile-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="order-steps-wrap" data-reveal>
        <h3 className="order-steps-title">Cara pesan mudah</h3>
        <ol className="order-steps">
          {ORDER_STEPS.map((step, idx) => (
            <li key={step.title} className="order-step">
              <span className="order-step-dot" aria-hidden="true">{idx + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
