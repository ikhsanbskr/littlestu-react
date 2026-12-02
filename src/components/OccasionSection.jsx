import { useState } from 'react';
import { buildWaUrl, formatRupiah, handleImgError, imgUrl } from '../utils/helpers';

const OCCASIONS = [
  {
    key: 'daily',
    label: 'Harian & bermain',
    heroImg: 'images/zula.jpeg',
    summary: 'Atasan katun tanpa lengan dipadukan dengan denim lurus yang kuat untuk bergerak aktif.',
    slugs: ['zula-tops', 'kania-jeans'],
  },
  {
    key: 'weekend',
    label: 'Jalan akhir pekan',
    heroImg: 'images/jiwoo3.jpeg',
    summary: 'Kemeja katun sejuk dan rok celana lipit yang rapi sekaligus nyaman saat anak berlari.',
    slugs: ['jiwoo-shirt', 'grey-skort'],
  },
  {
    key: 'family',
    label: 'Acara keluarga',
    heroImg: 'images/clarisa2.jpeg',
    summary: 'Atasan peplum monokrom berpadu celana panjang lurus hingga ukuran 5L.',
    slugs: ['clarisa-top', 'uni-trousers'],
  },
];

export default function OccasionSection({ productMap, waNumber, onOpenProduct }) {
  const [activeKey, setActiveKey] = useState('daily');
  const current = OCCASIONS.find((o) => o.key === activeKey) || OCCASIONS[0];
  const pairedProducts = current.slugs.map((slug) => productMap[slug]).filter(Boolean);
  const totalMin = pairedProducts.reduce((sum, p) => sum + Number(p.price_min || 0), 0);

  const waMessage =
    pairedProducts.length >= 2
      ? `Halo Admin LITTLESTU, saya tertarik dengan padu padan ${pairedProducts.map((p) => p.name).join(' dan ')} untuk ${current.label.toLowerCase()}. Apakah stoknya tersedia?`
      : 'Halo Admin LITTLESTU, saya ingin konsultasi padu padan pakaian anak.';

  return (
    <section className="occasion-section" id="occasions" aria-label="Padu padan sesuai momen">
      <div className="section-head" data-reveal>
        <div>
          <h2>Padu padan sesuai momen</h2>
        </div>
        <p className="section-note">Pilih suasana untuk melihat kombinasi pakaian</p>
      </div>

      <div className="occasion-wrap" data-reveal>
        <div className="occasion-tabs" role="tablist" aria-label="Pilihan momen">
          {OCCASIONS.map((occ) => (
            <button
              key={occ.key}
              type="button"
              role="tab"
              aria-selected={activeKey === occ.key}
              className={`occasion-tab${activeKey === occ.key ? ' is-active' : ''}`}
              onClick={() => setActiveKey(occ.key)}
            >
              {occ.label}
            </button>
          ))}
        </div>

        <div className="occasion-spread" role="tabpanel">
          <div className="occasion-editorial-photo" key={current.key}>
            <img
              src={imgUrl(current.heroImg)}
              alt={`Inspirasi ${current.label}`}
              loading="lazy"
              onError={handleImgError}
            />
            <div className="occasion-editorial-caption">
              <h3>{current.label}</h3>
              <p>{current.summary}</p>
            </div>
          </div>

          <div className="occasion-details">
            <div className="occasion-cards">
              {pairedProducts.map((prod) => (
                <article key={prod.slug} className="occasion-card">
                  <button
                    type="button"
                    className="occasion-card-media"
                    onClick={() => onOpenProduct(prod)}
                  >
                    <img
                      src={imgUrl(prod.primary_image)}
                      alt={prod.name}
                      loading="lazy"
                      onError={handleImgError}
                    />
                  </button>
                  <div className="occasion-card-body">
                    <span className="occasion-card-cat">{prod.category_label}</span>
                    <h4>{prod.name}</h4>
                    <p className="occasion-card-price">{prod.price_label}</p>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => onOpenProduct(prod)}
                    >
                      Lihat detail
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="occasion-bundle-bar">
              <div className="occasion-total">
                <span>Mulai dari</span>
                <strong>Rp{formatRupiah(totalMin)}</strong>
                <small>untuk 2 potong</small>
              </div>
              <a
                href={buildWaUrl(waNumber, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                Tanya paket ini via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
