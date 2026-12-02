import { useEffect, useRef, useState } from 'react';
import { handleImgError, imgUrl } from '../utils/helpers';

const PERKS = [
  {
    key: 'cotton',
    title: 'Katun & denim ringan',
    shortDesc: 'Menyerap keringat dan lembut untuk kulit anak.',
    img: 'images/perk-cotton.jpg',
    imgAlt: 'Detail serat kain katun lembut dan denim ringan',
    facts: [
      { label: 'Bahan', value: 'Katun & denim' },
      { label: 'Rasa', value: 'Halus & sejuk' },
      { label: 'Perawatan', value: 'Cuci lembut' },
    ],
    detailTitle: 'Katun pilihan & denim ringan',
    detailDesc:
      'Setiap koleksi LITTLESTU memakai katun sejuk dan denim ringan yang tidak kaku. Serat kainnya menyerap keringat dengan baik sehingga kulit anak tetap nyaman saat beraktivitas di dalam maupun luar ruangan.',
    highlights: [
      'Permukaan kain halus tanpa tekstur kasar di kulit sensitif.',
      'Denim ringan berpinggang karet elastis agar anak leluasa berlari.',
      'Warna dan serat kain tahan dicuci berulang kali.',
    ],
    ctaLabel: 'Lihat koleksi katun',
    ctaHref: '#new-arrivals',
    icon: (
      <path d="M12 3c4.5 3.5 7 7.2 7 11a7 7 0 0 1-14 0c0-3.8 2.5-7.5 7-11Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    ),
  },
  {
    key: 'silhouette',
    title: 'Potongan santai',
    shortDesc: 'Warna netral yang mudah dipadukan untuk harian.',
    img: 'images/perk-silhouette.jpg',
    imgAlt: 'Padu padan pakaian anak berwarna netral',
    facts: [
      { label: 'Ukuran', value: 'S – 5L' },
      { label: 'Usia', value: '1 – 12 thn' },
      { label: 'Model', value: 'Banyak unisex' },
    ],
    detailTitle: 'Siluet santai & mudah dipadukan',
    detailDesc:
      'Dirancang dengan palet warna hangat dan potongan longgar yang rapi. Orang tua bisa memadukan atasan, kemeja, skort, dan celana denim untuk bermain maupun acara keluarga.',
    highlights: [
      'Tersedia dari ukuran S sampai 5L (usia 1 sampai 12 tahun).',
      'Banyak model unisex yang cocok dipakai kembaran kakak dan adik.',
      'Potongan longgar memberi ruang gerak dan masa pakai lebih lama.',
    ],
    ctaLabel: 'Cek ukuran anak',
    ctaHref: '#size-guide',
    icon: (
      <path d="M12 3l2.4 5.3L20 9l-4 3.9.9 5.6-4.9-2.7-4.9 2.7.9-5.6-4-3.9 5.6-.7L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    ),
  },
  {
    key: 'shipping',
    title: 'Pengiriman cepat',
    shortDesc: 'Tersedia di Shopee, TikTok Shop, dan WhatsApp.',
    img: 'images/perk-shipping.jpg',
    imgAlt: 'Paket pakaian LITTLESTU yang dikemas rapi',
    facts: [
      { label: 'Batas order', value: '15.00 WIB' },
      { label: 'Jadwal', value: 'Senin – Sabtu' },
      { label: 'Jangkauan', value: 'Seluruh RI' },
    ],
    detailTitle: 'Dikemas rapi & dikirim cepat',
    detailDesc:
      'Pesanan dikemas rapi dan langsung diproses melalui toko resmi LITTLESTU. Kamu bisa berbelanja lewat Shopee, TikTok Shop, atau berkonsultasi ukuran terlebih dahulu lewat WhatsApp.',
    highlights: [
      'Pesanan terkonfirmasi sebelum pukul 15.00 WIB dikirim di hari yang sama.',
      'Pengiriman menjangkau seluruh Indonesia (Senin sampai Sabtu).',
      'Admin siap membantu cek stok dan rekomendasi ukuran lewat WhatsApp.',
    ],
    ctaLabel: 'Lihat cara pemesanan',
    ctaHref: '#cara-pesan',
    icon: (
      <>
        <path d="M3 7h11v9H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 10h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.5" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
];

export default function PerksSection() {
  const [activePerk, setActivePerk] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!activePerk) {
      setIsVisible(false);
      document.body.classList.remove('modal-open');
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return undefined;
    }

    if (!lastFocusedRef.current) {
      lastFocusedRef.current = document.activeElement;
    }
    document.body.classList.add('modal-open');

    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePerk(null);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activePerk]);

  const handleCtaClick = (e, href) => {
    e.preventDefault();
    setActivePerk(null);
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="perks" aria-label="Keunggulan LITTLESTU">
        <div className="perks-wrap">
          <div className="perks-list">
            {PERKS.map((perk, idx) => (
              <button
                key={perk.key}
                type="button"
                className="perk-card"
                data-reveal
                style={{ '--stagger': `${idx * 70}ms` }}
                onClick={() => setActivePerk(perk)}
              >
                <span className="perk-card-top">
                  <span className="perk-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      {perk.icon}
                    </svg>
                  </span>
                  <span className="perk-more">Lihat detail →</span>
                </span>
                <h3>{perk.title}</h3>
                <p>{perk.shortDesc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePerk && (
        <>
          <div
            className={`product-modal-overlay${isVisible ? ' is-visible' : ''}`}
            onClick={() => setActivePerk(null)}
          />
          <div
            className={`perk-modal${isVisible ? ' is-open' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="perkModalTitle"
          >
            <div className="perk-dialog">
              <button
                ref={closeBtnRef}
                type="button"
                className="perk-dialog-close"
                aria-label="Tutup detail keunggulan"
                onClick={() => setActivePerk(null)}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>

              <div className="perk-dialog-visual">
                <img
                  src={imgUrl(activePerk.img)}
                  alt={activePerk.imgAlt}
                  onError={handleImgError}
                />
                <div className="perk-dialog-visual-caption">
                  <span className="perk-dialog-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                      {activePerk.icon}
                    </svg>
                  </span>
                  <h2 id="perkModalTitle">{activePerk.detailTitle}</h2>
                </div>
              </div>

              <div className="perk-dialog-body">
                <dl className="perk-fact-strip">
                  {activePerk.facts.map((f) => (
                    <div key={f.label} className="perk-fact-item">
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="perk-dialog-desc">{activePerk.detailDesc}</p>

                <ul className="perk-point-list">
                  {activePerk.highlights.map((item) => (
                    <li key={item} className="perk-point-card">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12.5 9.5 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="perk-dialog-foot">
                  <a
                    href={activePerk.ctaHref}
                    className="btn btn-primary"
                    onClick={(e) => handleCtaClick(e, activePerk.ctaHref)}
                  >
                    {activePerk.ctaLabel} →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
