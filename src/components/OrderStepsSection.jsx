import { useState } from 'react';
import { buildWaUrl } from '../utils/helpers';

export default function OrderStepsSection({ waNumber, shopeeUrl }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: 'Pilih model & ukuran',
      desc: 'Lihat detail foto dan cek rekomendasi ukuran anak lewat kalkulator di atas.',
      actionLabel: 'Lihat katalog',
      actionHref: '#new-arrivals',
      external: false,
    },
    {
      title: 'Pesan lewat kanal resmi',
      desc: 'Checkout langsung di Shopee, TikTok Shop, atau tanya stok via WhatsApp.',
      actionLabel: 'Buka Shopee',
      actionHref: shopeeUrl,
      external: true,
    },
    {
      title: 'Dikirim di hari yang sama',
      desc: 'Pesanan terkonfirmasi sebelum pukul 15.00 WIB diproses pada hari yang sama.',
      actionLabel: 'Chat WhatsApp',
      actionHref: buildWaUrl(waNumber, 'Halo Admin LITTLESTU, saya ingin bertanya tentang pemesanan.'),
      external: true,
    },
  ];

  return (
    <section className="order-section" id="cara-pesan" aria-label="Cara pemesanan">
      <div className="section-head" data-reveal>
        <div>
          <h2>Cara pemesanan</h2>
        </div>
        <p className="section-note">Tiga langkah singkat sampai paket dikirim</p>
      </div>

      <div className="order-steps-grid" data-reveal>
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <div
              key={step.title}
              className={`order-step-card${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <div className="order-step-head">
                <span className="order-step-num" aria-hidden="true">
                  {idx + 1}
                </span>
                <h3>{step.title}</h3>
              </div>
              <p>{step.desc}</p>
              <a
                href={step.actionHref}
                target={step.external ? '_blank' : undefined}
                rel={step.external ? 'noopener noreferrer' : undefined}
                className="order-step-link"
                onClick={(e) => e.stopPropagation()}
              >
                {step.actionLabel} →
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
