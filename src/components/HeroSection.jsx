import { formatRupiah, handleImgError, imgUrl } from '../utils/helpers';

export default function HeroSection({ settings, productsCount, heroFloatProduct, onOpenProductBySlug }) {
  return (
    <section className="hero" id="hero" aria-label="Koleksi terbaru">
      <svg className="hero-deco" viewBox="0 0 600 600" aria-hidden="true">
        <path
          d="M50,300 C50,150 150,50 300,50 C450,50 550,150 550,300 C550,450 450,550 300,550"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="300" cy="300" r="190" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 6" />
      </svg>

      <div className="hero-inner">
        <div className="hero-text reveal">
          <div className="hero-eyebrow">
            <span className="eyebrow-badge">{settings.hero_badge || 'Koleksi Pilihan 2026'}</span>
            <span className="eyebrow-note">{settings.hero_note || 'Edisi Harian & Akhir Pekan'}</span>
          </div>

          <h1 className="hero-title">
            Little Style,<br />
            <em>Big Personality.</em>
          </h1>

          <p className="hero-sub">{settings.hero_subtitle || ''}</p>

          <div className="hero-actions">
            <a href="#new-arrivals" className="btn btn-primary">
              Lihat Katalog
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#size-guide" className="btn btn-ghost">
              Cek Ukuran Anak
            </a>
          </div>

          <dl className="hero-metrics" aria-label="Ringkasan koleksi LITTLESTU">
            <div className="hero-metric">
              <dt>Rentang Ukuran</dt>
              <dd>S – 5L</dd>
            </div>
            <div className="hero-metric">
              <dt>Penilaian Pembeli</dt>
              <dd>★ 4.9 / 5.0</dd>
            </div>
            <div className="hero-metric">
              <dt>Koleksi Aktif</dt>
              <dd>{productsCount} Model</dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage reveal">
          <div className="hero-media-main">
            <img
              src={imgUrl(settings.hero_image || 'images/zula3.jpeg')}
              alt="Anak mengenakan koleksi pakaian terbaru LITTLESTU"
              width="640"
              height="760"
              onError={handleImgError}
            />
            <button
              type="button"
              className="hero-photo-tag js-open-by-id"
              onClick={() => onOpenProductBySlug('zula-tops')}
            >
              <span className="photo-tag-kicker">Featured Look · Klik Detail</span>
              <strong>Zula &amp; Kania Series →</strong>
            </button>
          </div>

          {heroFloatProduct && (
            <button
              type="button"
              className="hero-media-float js-open-by-id"
              onClick={() => onOpenProductBySlug(heroFloatProduct.slug)}
            >
              <img
                src={imgUrl(heroFloatProduct.secondary_image || heroFloatProduct.primary_image)}
                alt={heroFloatProduct.name}
                width="320"
                height="320"
                onError={handleImgError}
              />
              <div className="float-caption">
                <span>{heroFloatProduct.name}</span>
                <strong>Rp{formatRupiah(heroFloatProduct.price_min)}</strong>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
