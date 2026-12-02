import { useEffect, useRef, useState } from 'react';

export default function Header({
  shopeeUrl,
  waNumber,
  favCount,
  isFavFilterActive,
  onToggleFavFilter,
  searchQuery,
  onSearchChange,
  matchCount,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerBackdropVisible, setDrawerBackdropVisible] = useState(false);

  const searchInputRef = useRef(null);
  const menuToggleRef = useRef(null);
  const drawerCloseRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const openDrawer = () => {
    setDrawerOpen(true);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      setDrawerBackdropVisible(true);
      drawerCloseRef.current?.focus();
    });
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerBackdropVisible(false);
    document.body.style.overflow = '';
    menuToggleRef.current?.focus();
  };

  const toggleSearch = () => {
    if (!searchOpen) {
      setSearchOpen(true);
      requestAnimationFrame(() => searchInputRef.current?.focus());
    } else {
      setSearchOpen(false);
      onSearchChange('');
    }
  };

  const closeSearch = () => {
    setSearchOpen(false);
    onSearchChange('');
  };

  const trimmedQuery = searchQuery.trim();

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="siteHeader">
        <div className="header-inner">
          <a href="#hero" className="logo" aria-label="LITTLESTU beranda">
            <span className="logo-mark">LITTLESTU</span>
            <span className="logo-tag">Kidswear Studio</span>
          </a>

          <nav className="main-nav" id="mainNav" aria-label="Navigasi utama">
            <ul>
              <li><a href="#hero">Beranda</a></li>
              <li><a href="#collection">Lookbook</a></li>
              <li><a href="#new-arrivals">Katalog</a></li>
              <li><a href="#size-guide">Cek Ukuran</a></li>
              <li><a href="#reviews-faq">Ulasan &amp; FAQ</a></li>
              <li><a href="#about">Cerita Kami</a></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              id="searchToggle"
              aria-label="Buka pencarian"
              aria-expanded={searchOpen}
              aria-controls="searchPanel"
              onClick={toggleSearch}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              className="icon-btn"
              id="favToggle"
              aria-label={`Filter produk favorit (${favCount} item)`}
              aria-pressed={isFavFilterActive}
              title="Lihat produk favorit"
              onClick={onToggleFavFilter}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20.5s-7.5-4.6-10-9.4C.5 7.6 2.4 4 6 4c2.1 0 3.6 1.1 4.5 2.3l1.5 2 1.5-2C14.4 5.1 15.9 4 18 4c3.6 0 5.5 3.6 4 7.1-2.5 4.8-10 9.4-10 9.4Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="fav-count" id="favCount" hidden={favCount === 0}>
                {favCount}
              </span>
            </button>

            <a href={shopeeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-header-cta">
              Belanja Shopee
            </a>

            <button
              ref={menuToggleRef}
              type="button"
              className="icon-btn menu-toggle"
              id="menuToggle"
              aria-label="Buka menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              onClick={() => (drawerOpen ? closeDrawer() : openDrawer())}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
          </div>
        </div>

        <div className="search-panel" id="searchPanel" hidden={!searchOpen}>
          <div className="search-panel-inner">
            <label className="visually-hidden" htmlFor="searchInput">Cari produk</label>
            <input
              ref={searchInputRef}
              type="search"
              id="searchInput"
              placeholder="Cari nama produk, mis. 'Alicia', 'Jeans', 'Kemeja'…"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <button type="button" className="icon-btn" id="searchClose" aria-label="Tutup pencarian" onClick={closeSearch}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <p className="search-hint" id="searchResultCount" aria-live="polite">
            {trimmedQuery ? `${matchCount} produk ditemukan untuk "${trimmedQuery.toLowerCase()}"` : ''}
          </p>
        </div>
      </header>

      <div
        className={`drawer-backdrop${drawerBackdropVisible ? ' is-visible' : ''}`}
        id="drawerBackdrop"
        hidden={!drawerOpen}
        onClick={closeDrawer}
      />
      <div className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`} id="mobileDrawer" aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <div>
            <span className="logo-mark">LITTLESTU</span>
            <span className="logo-tag">Kidswear Studio</span>
          </div>
          <button
            ref={drawerCloseRef}
            type="button"
            className="icon-btn"
            id="drawerClose"
            aria-label="Tutup menu"
            onClick={closeDrawer}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav aria-label="Navigasi mobile">
          <ul>
            <li><a href="#hero" onClick={closeDrawer}>Beranda</a></li>
            <li><a href="#collection" onClick={closeDrawer}>Lookbook &amp; Shop the Look</a></li>
            <li><a href="#categories" onClick={closeDrawer}>Kategori Koleksi</a></li>
            <li><a href="#new-arrivals" onClick={closeDrawer}>Katalog Produk</a></li>
            <li><a href="#size-guide" onClick={closeDrawer}>Kalkulator &amp; Panduan Ukuran</a></li>
            <li><a href="#reviews-faq" onClick={closeDrawer}>Ulasan &amp; Tanya Jawab</a></li>
            <li><a href="#about" onClick={closeDrawer}>Tentang LITTLESTU</a></li>
          </ul>
        </nav>
        <div className="drawer-cta">
          <a href={shopeeUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer" onClick={closeDrawer}>
            Belanja di Shopee
          </a>
          <a href={`https://wa.me/${waNumber}`} className="btn btn-outline" target="_blank" rel="noopener noreferrer" onClick={closeDrawer}>
            Chat WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
