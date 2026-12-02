import { useEffect, useRef } from 'react';
import { buildWaUrl, handleImgError, imgUrl } from '../utils/helpers';

export default function WishlistDrawer({
  isOpen,
  favoriteProducts,
  waNumber,
  onClose,
  onRemoveFav,
  onOpenProduct,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const waText =
    favoriteProducts.length > 0
      ? `Halo Admin LITTLESTU, saya tertarik dengan produk favorit saya: ${favoriteProducts
          .map((p) => p.name)
          .join(', ')}. Apakah stoknya tersedia?`
      : '';

  return (
    <>
      <div
        className={`drawer-backdrop${isOpen ? ' is-visible' : ''}`}
        hidden={!isOpen}
        onClick={onClose}
      />
      <aside
        className={`wishlist-drawer${isOpen ? ' is-open' : ''}`}
        aria-label="Daftar produk favorit"
        aria-hidden={!isOpen}
      >
        <div className="drawer-head">
          <span className="wishlist-title">Favorit saya ({favoriteProducts.length})</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            aria-label="Tutup daftar favorit"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="wishlist-body">
          {favoriteProducts.length === 0 ? (
            <div className="wishlist-empty">
              <p>Daftar favorit kamu masih kosong.</p>
              <span>Tekan ikon hati pada produk yang kamu suka untuk menyimpannya di sini.</span>
              <a href="#new-arrivals" className="btn btn-outline btn-sm" onClick={onClose}>
                Telusuri katalog
              </a>
            </div>
          ) : (
            <ul className="wishlist-list">
              {favoriteProducts.map((item) => (
                <li key={item.slug} className="wishlist-item">
                  <img
                    src={imgUrl(item.primary_image)}
                    alt={item.name}
                    onError={handleImgError}
                  />
                  <div className="wishlist-item-info">
                    <strong>{item.name}</strong>
                    <span>{item.price_label}</span>
                    <div className="wishlist-item-actions">
                      <button
                        type="button"
                        className="wishlist-link"
                        onClick={() => {
                          onClose();
                          onOpenProduct(item);
                        }}
                      >
                        Lihat detail
                      </button>
                      <button
                        type="button"
                        className="wishlist-remove"
                        onClick={() => onRemoveFav(item.slug, item.name)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {favoriteProducts.length > 0 && (
          <div className="drawer-cta">
            <a
              href={buildWaUrl(waNumber, waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
            >
              Tanya semua favorit via WhatsApp
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
