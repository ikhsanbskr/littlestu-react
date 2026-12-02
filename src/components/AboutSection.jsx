import { handleImgError, imgUrl } from '../utils/helpers';

export default function AboutSection({ settings, igUrl, tiktokUrl }) {
  return (
    <section className="about" id="about" aria-label="Tentang LITTLESTU">
      <div className="about-inner">
        <div className="about-collage reveal">
          <div className="about-photo-main">
            <img
              src={imgUrl('images/alicia.jpeg')}
              alt="Koleksi pakaian LITTLESTU"
              loading="lazy"
              onError={handleImgError}
            />
          </div>
          <div className="about-photo-sub" aria-hidden="true">
            <img src={imgUrl('images/littlestu.jpeg')} alt="" loading="lazy" onError={handleImgError} />
          </div>
        </div>

        <div className="about-text reveal">
          <p className="section-eyebrow">Cerita LITTLESTU</p>
          <h2>{settings.about_title || 'Dibuat untuk Anak yang Aktif Bergerak'}</h2>
          <blockquote className="about-quote">{settings.about_quote || ''}</blockquote>
          <p>{settings.about_desc || ''}</p>
          <div className="about-links">
            <a href={igUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Ikuti @littlestu.id
            </a>
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              TikTok @littlestu.kidswear
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
