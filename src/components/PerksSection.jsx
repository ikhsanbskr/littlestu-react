export default function PerksSection() {
  return (
    <section className="perks" aria-label="Keunggulan LITTLESTU">
      <div className="perks-wrap">
        <ul className="perks-list">
          <li className="perk-item reveal">
            <div className="perk-top">
              <span className="perk-num">01 / MATERIAL</span>
              <span className="perk-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3c4.5 3.5 7 7.2 7 11a7 7 0 0 1-14 0c0-3.8 2.5-7.5 7-11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <div>
              <h3>Bahan Katun &amp; Denim Ringan</h3>
              <p>Lembut, menyerap keringat, dan aman untuk kulit sensitif anak saat beraktivitas di dalam maupun luar ruangan.</p>
            </div>
          </li>

          <li className="perk-item reveal">
            <div className="perk-top">
              <span className="perk-num">02 / SILUET</span>
              <span className="perk-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3l2.4 5.3L20 9l-4 3.9.9 5.6-4.9-2.7-4.9 2.7.9-5.6-4-3.9 5.6-.7L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <div>
              <h3>Potongan Timeless &amp; Mudah Dipadukan</h3>
              <p>Warna hangat dan desain minimalis ala Korea yang mudah dipadupadankan untuk gaya kasual hingga acara keluarga.</p>
            </div>
          </li>

          <li className="perk-item reveal">
            <div className="perk-top">
              <span className="perk-num">03 / LAYANAN</span>
              <span className="perk-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 7h11v9H3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M14 10h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="7" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17.5" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
            </div>
            <div>
              <h3>Pengiriman Cepat ke Seluruh Indonesia</h3>
              <p>Dikemas rapi dan tersedia melalui Shopee, TikTok Shop, serta pemesanan maupun konsultasi ukuran lewat WhatsApp.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
