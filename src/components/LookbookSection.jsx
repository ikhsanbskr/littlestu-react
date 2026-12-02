import { useState } from 'react';
import { handleImgError, imgUrl } from '../utils/helpers';

export default function LookbookSection({ slides, onOpenProductBySlug }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!slides || slides.length === 0) return null;

  const total = slides.length;
  const goPrev = () => setCurrentSlide((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrentSlide((prev) => (prev + 1) % total);

  return (
    <section className="featured" id="collection" aria-label="Lookbook pilihan">
      <div className="section-head" data-reveal>
        <div>
          <h2>Inspirasi padu padan</h2>
        </div>
        <p className="section-note">Klik tanda + pada foto untuk detail produk</p>
      </div>

      <div className="featured-bento">
        <div className="featured-slider" id="featuredSlider" data-reveal>
          <div className="featured-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {slides.map((slide) => {
              const hotspots = slide.hotspots || [];
              return (
                <div className="featured-slide" key={slide.id}>
                  <img
                    src={imgUrl(slide.image)}
                    alt={slide.title}
                    width="900"
                    height="700"
                    onError={handleImgError}
                  />
                  {hotspots.map((hs, hsIdx) => (
                    <button
                      key={`${slide.id}-hs-${hsIdx}`}
                      type="button"
                      className="hotspot-pin js-open-by-id"
                      style={{ top: `${Number(hs.top ?? 40)}%`, left: `${Number(hs.left ?? 50)}%` }}
                      aria-label={`Lihat produk ${hs.label || ''}`}
                      onClick={() => hs.slug && onOpenProductBySlug(hs.slug)}
                    >
                      <span className="hotspot-plus">+</span>
                      <span className="hotspot-label">{hs.label || ''}</span>
                    </button>
                  ))}

                  <div className="featured-content">
                    <span className="featured-pill">{slide.pill_label}</span>
                    <h3>{slide.title}</h3>
                    <p>{slide.description}</p>
                    {hotspots.length > 0 && (
                      <div className="featured-look-items">
                        {hotspots.map((hs, hsIdx) => (
                          <button
                            key={`${slide.id}-chip-${hsIdx}`}
                            type="button"
                            className="look-chip js-open-by-id"
                            onClick={() => hs.slug && onOpenProductBySlug(hs.slug)}
                          >
                            {String(hs.label || '').split('·')[0].trim()} →
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className="featured-arrow featured-arrow--prev"
                aria-label="Slide sebelumnya"
                onClick={goPrev}
              >
                ‹
              </button>
              <button
                type="button"
                className="featured-arrow featured-arrow--next"
                aria-label="Slide berikutnya"
                onClick={goNext}
              >
                ›
              </button>

              <div className="featured-dots" role="tablist" aria-label="Navigasi slide lookbook">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={idx === currentSlide ? 'active' : ''}
                    aria-label={`Buka slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="featured-side">
          <article className="lookbook-card" data-reveal style={{ '--stagger': '80ms' }}>
            <img
              src={imgUrl('images/alicia4.jpeg')}
              alt="Alicia Knit & Pleated Set"
              loading="lazy"
              onError={handleImgError}
            />
            <div className="lookbook-card-overlay">
              <span className="lookbook-tag">Setelan</span>
              <h3>Alicia Knit &amp; Pleated Skirt</h3>
              <p>Rp108.000 – Rp138.000 · S–4L</p>
              <button
                type="button"
                className="lookbook-btn js-open-by-id"
                onClick={() => onOpenProductBySlug('alicia-set')}
              >
                Lihat detail →
              </button>
            </div>
          </article>

          <article className="lookbook-card" data-reveal style={{ '--stagger': '160ms' }}>
            <img
              src={imgUrl('images/clarisa2.jpeg')}
              alt="Clarisa Top & Skort Pairing"
              loading="lazy"
              onError={handleImgError}
            />
            <div className="lookbook-card-overlay">
              <span className="lookbook-tag">Monokrom</span>
              <h3>Clarisa Top &amp; Skort</h3>
              <p>Rp169.000 · Katun ringan</p>
              <button
                type="button"
                className="lookbook-btn js-open-by-id"
                onClick={() => onOpenProductBySlug('clarisa-top')}
              >
                Lihat detail →
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
