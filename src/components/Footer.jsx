import { useState } from 'react';

export default function Footer({ waNumber, shopeeUrl, tiktokUrl, igUrl, onFilterFromFooter }) {
  const [openCols, setOpenCols] = useState({ col1: false, col2: false, col3: false });

  const toggleCol = (key) => {
    setOpenCols((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFilterClick = (e, filterKey) => {
    e.preventDefault();
    onFilterFromFooter(filterKey);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="logo-mark">LITTLESTU</span>
          <p>
            Pakaian anak pilihan yang nyaman, lembut di kulit, dan penuh karakter untuk menemani tumbuh kembang si kecil.
          </p>
          <div className="footer-social" aria-label="Media sosial LITTLESTU">
            <a href={igUrl} aria-label="Instagram LITTLESTU" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href={tiktokUrl} aria-label="TikTok LITTLESTU" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M14 4v10.2a3.2 3.2 0 1 1-2.4-3.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 4c.4 2 2 3.5 4 3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
            <a href={`https://wa.me/${waNumber}`} aria-label="WhatsApp LITTLESTU" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 20l1.3-3.8A8 8 0 1 1 8.8 19L4 20Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <button
            type="button"
            className="footer-col-toggle"
            aria-expanded={openCols.col1}
            onClick={() => toggleCol('col1')}
          >
            Kategori Koleksi
          </button>
          <ul className={`footer-col-list${openCols.col1 ? ' is-open' : ''}`}>
            <li><a href="#new-arrivals" onClick={(e) => handleFilterClick(e, 'girls')}>Girls Collection</a></li>
            <li><a href="#new-arrivals" onClick={(e) => handleFilterClick(e, 'boys')}>Boys &amp; Unisex</a></li>
            <li><a href="#new-arrivals" onClick={(e) => handleFilterClick(e, 'tops')}>Atasan &amp; Kemeja</a></li>
            <li><a href="#new-arrivals" onClick={(e) => handleFilterClick(e, 'bottoms')}>Celana &amp; Skort</a></li>
            <li><a href="#new-arrivals" onClick={(e) => handleFilterClick(e, 'setelan')}>Setelan &amp; Jumpsuit</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <button
            type="button"
            className="footer-col-toggle"
            aria-expanded={openCols.col2}
            onClick={() => toggleCol('col2')}
          >
            Bantuan Pelanggan
          </button>
          <ul className={`footer-col-list${openCols.col2 ? ' is-open' : ''}`}>
            <li><a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a></li>
            <li><a href="#size-guide">Kalkulator Ukuran (S–5L)</a></li>
            <li><a href="#reviews-faq">Ulasan &amp; Tanya Jawab</a></li>
            <li><a href="#collection">Lookbook Padu Padan</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <button
            type="button"
            className="footer-col-toggle"
            aria-expanded={openCols.col3}
            onClick={() => toggleCol('col3')}
          >
            Toko Resmi
          </button>
          <ul className={`footer-col-list${openCols.col3 ? ' is-open' : ''}`}>
            <li><a href={shopeeUrl} target="_blank" rel="noopener noreferrer">Shopee Official</a></li>
            <li><a href={tiktokUrl} target="_blank" rel="noopener noreferrer">TikTok Shop</a></li>
            <li><a href={igUrl} target="_blank" rel="noopener noreferrer">Instagram @littlestu.id</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© <span id="footerYear">{year}</span> LITTLESTU. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
