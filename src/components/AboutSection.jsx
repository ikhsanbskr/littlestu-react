import { handleImgError, imgUrl } from '../utils/helpers';

export default function AboutSection({ settings, igUrl, tiktokUrl }) {
  return (
    <section className="about" id="about" aria-label="Tentang LITTLESTU">
      <div className="about-inner">
        <div className="about-collage" data-reveal>
          <div className="about-photo-main">
            <img
              src={imgUrl('images/alicia.jpeg')}
              alt="Koleksi pakaian LITTLESTU"
              loading="lazy"
              onError={handleImgError}
            />
          </div>
        </div>

        <div className="about-text" data-reveal style={{ '--stagger': '80ms' }}>
          <h2>{settings.about_title || 'Nyaman dipakai bergerak seharian'}</h2>
          <blockquote className="about-quote">{settings.about_quote || ''}</blockquote>
          <p>{settings.about_desc || ''}</p>
          <div className="about-links">
            <a href={igUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Instagram @littlestu.id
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
