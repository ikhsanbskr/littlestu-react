import { handleImgError, imgUrl } from '../utils/helpers';

export default function HeroSection({ settings, onOpenProductBySlug }) {
  return (
    <section className="hero" id="hero" aria-label="Koleksi terbaru">
      <div className="hero-inner">
        <div className="hero-text">
          <h1 className="hero-title">
            Pakaian anak katun lembut, ukuran S–5L
          </h1>

          <p className="hero-sub">
            {settings.hero_subtitle || 'Potongan santai dari katun pilihan dan denim ringan untuk aktivitas harian si kecil.'}
          </p>

          <div className="hero-actions">
            <a href="#new-arrivals" className="btn btn-primary">
              Belanja sekarang
            </a>
            <a href="#size-guide" className="btn btn-ghost">
              Cek ukuran
            </a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-media-main">
            <img
              src={imgUrl(settings.hero_image || 'images/zula3.jpeg')}
              alt="Anak mengenakan koleksi pakaian LITTLESTU"
              width="640"
              height="760"
              onError={handleImgError}
            />
            <button
              type="button"
              className="hero-photo-tag js-open-by-id"
              onClick={() => onOpenProductBySlug('zula-tops')}
            >
              Zula Tops · Lihat detail →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
