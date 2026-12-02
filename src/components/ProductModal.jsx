import { useEffect, useMemo, useRef, useState } from 'react';
import { buildWaUrl, FALLBACK_IMG, handleImgError, imgUrl } from '../utils/helpers';

export default function ProductModal({
  product,
  initialSize = '',
  initialColor = '',
  productMap,
  waNumber,
  defaultShopeeUrl,
  defaultTiktokUrl,
  onSelectProduct,
  onClose,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0, time: 0, active: false, lockedAxis: null });

  const images = useMemo(() => {
    if (!product) return [];
    const list = product.gallery_images && product.gallery_images.length > 0
      ? product.gallery_images
      : [product.primary_image];
    return list.map((src) => imgUrl(src));
  }, [product]);

  const colors = useMemo(() => product?.colors || [], [product]);

  const sizes = useMemo(() => {
    if (!product) return [];
    const raw = product.sizes_available || 'S,M,L,2L,3L,4L';
    return raw.split(',').map((s) => s.trim()).filter(Boolean);
  }, [product]);

  const pairProducts = useMemo(() => {
    if (!product || !product.pair_slugs) return [];
    return product.pair_slugs.map((slug) => productMap[slug]).filter(Boolean);
  }, [product, productMap]);

  useEffect(() => {
    if (!product) {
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

    const matchedColorIdx = initialColor
      ? colors.findIndex((c) => c.name === initialColor)
      : 0;
    const startColorIdx = matchedColorIdx >= 0 ? matchedColorIdx : 0;

    setSlideIdx(startColorIdx < images.length ? startColorIdx : 0);
    setDragOffset(0);
    setIsDragging(false);
    setSelectedColor(colors[startColorIdx]?.name || colors[0]?.name || '');
    setSelectedSize(
      initialSize && sizes.includes(initialSize)
        ? initialSize
        : sizes.includes('L')
        ? 'L'
        : sizes[0] || 'L'
    );
    document.body.classList.add('modal-open');

    const raf = requestAnimationFrame(() => {
      setIsVisible(true);
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [product, initialSize, initialColor, images.length, colors, sizes, onClose]);

  if (!product) return null;

  const totalImages = images.length || 1;
  const goToSlide = (idx) => {
    setSlideIdx(((idx % totalImages) + totalImages) % totalImages);
  };

  const handlePointerStart = (clientX, clientY) => {
    if (totalImages <= 1) return;
    dragStartRef.current = { x: clientX, y: clientY, time: Date.now(), active: true, lockedAxis: null };
    setIsDragging(true);
  };

  const handlePointerMove = (clientX, clientY) => {
    const st = dragStartRef.current;
    if (!st.active) return;
    const dx = clientX - st.x;
    const dy = clientY - st.y;

    if (!st.lockedAxis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      st.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }
    if (st.lockedAxis !== 'x') return;

    const atStart = slideIdx === 0 && dx > 0;
    const atEnd = slideIdx === totalImages - 1 && dx < 0;
    const damped = atStart || atEnd ? dx * 0.35 : dx;
    setDragOffset(damped);
  };

  const handlePointerEnd = () => {
    const st = dragStartRef.current;
    if (!st.active) return;
    st.active = false;
    setIsDragging(false);

    const dx = dragOffset;
    const elapsed = Math.max(1, Date.now() - st.time);
    const velocity = Math.abs(dx) / elapsed;

    if (st.lockedAxis === 'x' && (Math.abs(dx) > 45 || velocity > 0.25)) {
      if (dx < 0 && slideIdx < totalImages - 1) {
        setSlideIdx((prev) => prev + 1);
      } else if (dx > 0 && slideIdx > 0) {
        setSlideIdx((prev) => prev - 1);
      }
    }
    setDragOffset(0);
  };

  const colorPart = selectedColor ? ` warna ${selectedColor}` : '';
  const sizePart = selectedSize ? ` ukuran ${selectedSize}` : '';
  const waHref = buildWaUrl(
    waNumber,
    `Halo Admin LITTLESTU, saya tertarik memesan ${product.name}${colorPart}${sizePart}. Apakah stoknya masih tersedia?`
  );

  return (
    <>
      <div
        className={`product-modal-overlay${isVisible ? ' is-visible' : ''}`}
        id="productModalOverlay"
        onClick={onClose}
      />
      <div
        className={`product-modal${isVisible ? ' is-open' : ''}`}
        id="productModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="productModalTitle"
        aria-hidden={!isVisible}
      >
        <div className="product-modal-sheet">
          <button
            ref={closeBtnRef}
            type="button"
            className="product-modal-close"
            id="productModalClose"
            aria-label="Tutup detail produk"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <div className="product-modal-layout">
            <div
              className={`product-modal-slider${isDragging ? ' is-dragging' : ''}`}
              id="productModalSlider"
              onTouchStart={(e) => handlePointerStart(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchMove={(e) => handlePointerMove(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchEnd={handlePointerEnd}
              onTouchCancel={handlePointerEnd}
              onMouseDown={(e) => {
                if (e.button !== 0 || e.target.closest('button')) return;
                e.preventDefault();
                handlePointerStart(e.clientX, e.clientY);
              }}
              onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
              onMouseUp={handlePointerEnd}
              onMouseLeave={handlePointerEnd}
            >
              <div
                className="product-modal-track"
                id="productModalTrack"
                style={{
                  transform: `translateX(calc(-${slideIdx * 100}% + ${dragOffset}px))`,
                  transition: isDragging ? 'none' : undefined,
                }}
              >
                {(images.length ? images : [FALLBACK_IMG]).map((src, i) => (
                  <img
                    key={`${product.slug}-slide-${i}`}
                    src={src}
                    alt={`Foto produk ${product.name} ${i + 1}`}
                    draggable={false}
                    onError={handleImgError}
                  />
                ))}
              </div>

              {totalImages > 1 && (
                <>
                  <span className="slide-counter" aria-hidden="true">
                    {slideIdx + 1} / {totalImages}
                  </span>
                  <button
                    type="button"
                    className="slider-arrow slider-arrow--prev"
                    id="sliderPrev"
                    aria-label="Foto sebelumnya"
                    onClick={() => goToSlide(slideIdx - 1)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M14.5 5 8 12l6.5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="slider-arrow slider-arrow--next"
                    id="sliderNext"
                    aria-label="Foto berikutnya"
                    onClick={() => goToSlide(slideIdx + 1)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M9.5 5 16 12l-6.5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="slider-dots" id="sliderDots" role="tablist" aria-label="Pilih foto produk">
                    {images.map((_, i) => (
                      <button
                        key={`${product.slug}-dot-${i}`}
                        type="button"
                        className={i === slideIdx ? 'is-active' : ''}
                        aria-label={`Lihat foto ${i + 1}`}
                        onClick={() => goToSlide(i)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="product-modal-body">
              <h2 className="product-modal-title" id="productModalTitle">
                {product.name}
              </h2>
              <p className="product-modal-price" id="productModalPrice">
                {product.price_label}
              </p>

              <div className="modal-option-group">
                <span className="modal-option-label">Warna</span>
                <div className="product-modal-colors" id="productModalColors" role="group" aria-label="Warna tersedia">
                  {colors.map((c, idx) => (
                    <button
                      key={`${product.slug}-mcolor-${idx}`}
                      type="button"
                      className={`product-modal-color-item${selectedColor === c.name ? ' is-selected' : ''}`}
                      onClick={() => {
                        setSelectedColor(c.name);
                        if (idx < totalImages) goToSlide(idx);
                      }}
                    >
                      <span className="dot" style={{ '--dot': c.hex }} />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-option-group">
                <div className="modal-option-head">
                  <span className="modal-option-label">Ukuran</span>
                  <span className="product-modal-size" id="productModalSize">
                    {product.size_note}
                  </span>
                </div>
                <div className="product-modal-sizes" id="productModalSizes" role="group" aria-label="Ukuran tersedia">
                  {sizes.map((sz) => (
                    <button
                      key={`${product.slug}-msize-${sz}`}
                      type="button"
                      className={`size-chip${selectedSize === sz ? ' is-selected' : ''}`}
                      onClick={() => setSelectedSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <p className="product-modal-desc" id="productModalDesc">
                {product.description}
              </p>

              {pairProducts.length > 0 && (
                <div className="modal-pair-box" id="modalPairBox">
                  <span className="modal-option-label">Cocok dipadukan dengan</span>
                  <div className="modal-pair-list" id="modalPairList">
                    {pairProducts.map((pair) => (
                      <button
                        key={pair.slug}
                        type="button"
                        className="pair-card"
                        onClick={() => onSelectProduct(pair)}
                      >
                        <img src={imgUrl(pair.primary_image)} alt={pair.name} onError={handleImgError} />
                        <div className="pair-card-info">
                          <span className="pair-card-name">{pair.name}</span>
                          <span className="pair-card-price">{pair.price_label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="product-modal-actions">
                <div className="modal-actions-row">
                  <a
                    href={product.shopee_url || defaultShopeeUrl}
                    className="btn btn-primary"
                    id="productModalShopee"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Beli di Shopee
                  </a>
                  <a
                    href={product.tiktok_url || defaultTiktokUrl}
                    className="btn btn-outline"
                    id="productModalTiktok"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Beli di TikTok Shop
                  </a>
                </div>
                <a
                  href={waHref}
                  className="btn btn-wa"
                  id="productModalWa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 20l1.3-3.8A8 8 0 1 1 8.8 19L4 20Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  </svg>
                  <span id="productModalWaText">
                    Tanya stok ({selectedSize || 'Pilih ukuran'}) via WhatsApp
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
