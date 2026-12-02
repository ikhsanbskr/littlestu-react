export default function PerksSection() {
  const perks = [
    {
      title: 'Katun & denim ringan',
      desc: 'Menyerap keringat dan lembut untuk kulit anak.',
      icon: (
        <path d="M12 3c4.5 3.5 7 7.2 7 11a7 7 0 0 1-14 0c0-3.8 2.5-7.5 7-11Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      ),
    },
    {
      title: 'Potongan santai',
      desc: 'Warna netral yang mudah dipadukan untuk harian.',
      icon: (
        <path d="M12 3l2.4 5.3L20 9l-4 3.9.9 5.6-4.9-2.7-4.9 2.7.9-5.6-4-3.9 5.6-.7L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      ),
    },
    {
      title: 'Pengiriman cepat',
      desc: 'Tersedia di Shopee, TikTok Shop, dan WhatsApp.',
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

  return (
    <section className="perks" aria-label="Keunggulan LITTLESTU">
      <div className="perks-wrap">
        <ul className="perks-list">
          {perks.map((perk, idx) => (
            <li
              key={perk.title}
              className="perk-item"
              data-reveal
              style={{ '--stagger': `${idx * 70}ms` }}
            >
              <span className="perk-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  {perk.icon}
                </svg>
              </span>
              <div>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
