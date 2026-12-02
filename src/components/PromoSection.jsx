import { handleImgError, imgUrl } from '../utils/helpers';

export default function PromoSection({ settings, shopeeUrl, tiktokUrl }) {
  return (
    <section className="promo reveal" aria-label="Penawaran spesial">
      <div className="promo-grid">
        <div className="promo-copy">
          <span className="promo-kicker">{settings.promo_kicker || 'Penawaran Toko Resmi'}</span>
          <h2>{settings.promo_title || 'Voucher & Harga Spesial di Marketplace Resmi'}</h2>
          <p>{settings.promo_desc || ''}</p>
          <div className="promo-actions">
            <a href={shopeeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Kunjungi Shopee
            </a>
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Buka TikTok Shop
            </a>
          </div>
        </div>

        <div className="promo-visual" aria-hidden="true">
          <img src={imgUrl('images/zula2.jpeg')} alt="" loading="lazy" onError={handleImgError} />
          <img src={imgUrl('images/jiwoo2.jpeg')} alt="" loading="lazy" onError={handleImgError} />
        </div>
      </div>
    </section>
  );
}
