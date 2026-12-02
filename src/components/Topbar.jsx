export default function Topbar({ text, shopeeUrl, tiktokUrl }) {
  return (
    <div className="topbar" role="region" aria-label="Informasi toko">
      <div className="topbar-inner">
        <p className="topbar-text">
          <span className="topbar-dot" aria-hidden="true" />
          {text || 'Koleksi Pakaian Anak Ukuran S–5L • Pengiriman Seluruh Indonesia'}
        </p>
        <div className="topbar-links">
          <a href={shopeeUrl} target="_blank" rel="noopener noreferrer">
            Shopee Resmi
          </a>
          <span aria-hidden="true">·</span>
          <a href={tiktokUrl} target="_blank" rel="noopener noreferrer">
            TikTok Shop
          </a>
          <span aria-hidden="true">·</span>
          <a href="#size-guide">Kalkulator Ukuran</a>
        </div>
      </div>
    </div>
  );
}
