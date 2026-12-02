import { useMemo, useState } from 'react';
import { buildWaUrl } from '../utils/helpers';

const DEFAULT_SIZE_TIERS = [
  { code: 'S', ageLabel: '1 – 2 Tahun', maxHeight: 90, maxWeight: 13, maxAge: 2 },
  { code: 'M', ageLabel: '2 – 3 Tahun', maxHeight: 100, maxWeight: 16, maxAge: 3 },
  { code: 'L', ageLabel: '4 – 5 Tahun', maxHeight: 110, maxWeight: 20, maxAge: 5 },
  { code: 'XL / 2L', ageLabel: '6 – 7 Tahun', maxHeight: 120, maxWeight: 25, maxAge: 7 },
  { code: '3L', ageLabel: '8 – 9 Tahun', maxHeight: 130, maxWeight: 30, maxAge: 9 },
  { code: '4L – 5L', ageLabel: '10 – 12 Tahun', maxHeight: 999, maxWeight: 999, maxAge: 99 },
];

const AGE_PRESETS = [
  { label: 'Balita (2 thn)', age: 2, weight: 12, height: 86 },
  { label: 'TK (4 thn)', age: 4, weight: 17, height: 104 },
  { label: 'SD awal (7 thn)', age: 7, weight: 23, height: 118 },
  { label: 'SD akhir (10 thn)', age: 10, weight: 32, height: 135 },
];

export default function SizeGuideSection({ sizeGuides, waNumber }) {
  const [age, setAge] = useState(4);
  const [weight, setWeight] = useState(17);
  const [height, setHeight] = useState(104);
  const [fitPref, setFitPref] = useState('regular');

  const tiers = useMemo(() => {
    if (!sizeGuides || sizeGuides.length === 0) return DEFAULT_SIZE_TIERS;
    return sizeGuides.map((sg) => ({
      code: sg.size_code,
      ageLabel: sg.age_range,
      maxHeight: Number(sg.max_height),
      maxWeight: Number(sg.max_weight),
      maxAge: Number(sg.max_age),
    }));
  }, [sizeGuides]);

  const result = useMemo(() => {
    const loosePref = fitPref === 'loose';

    let idxH = tiers.findIndex((t) => height <= t.maxHeight);
    let idxW = tiers.findIndex((t) => weight <= t.maxWeight);
    let idxA = tiers.findIndex((t) => age <= t.maxAge);
    if (idxH === -1) idxH = tiers.length - 1;
    if (idxW === -1) idxW = tiers.length - 1;
    if (idxA === -1) idxA = tiers.length - 1;

    let bestIdx = Math.max(idxH, idxW);
    if (idxA > bestIdx) bestIdx = Math.min(tiers.length - 1, Math.round((bestIdx + idxA) / 2));
    if (loosePref && bestIdx < tiers.length - 1) bestIdx += 1;

    const tier = tiers[bestIdx];
    const waText = `Halo Admin LITTLESTU, saya ingin konsultasi ukuran baju anak (Usia: ${age} thn, Tinggi: ${height} cm, Berat: ${weight} kg). Hasil kalkulator merekomendasikan Ukuran ${tier.code}. Apakah sudah pas?`;

    return {
      code: tier.code,
      bestIdx,
      desc: `Tinggi ${height} cm, berat ${weight} kg (${
        loosePref ? 'potongan agak longgar' : `estimasi usia ${tier.ageLabel}`
      }).`,
      waUrl: buildWaUrl(waNumber, waText),
    };
  }, [age, weight, height, fitPref, tiers, waNumber]);

  const applyPreset = (preset) => {
    setAge(preset.age);
    setWeight(preset.weight);
    setHeight(preset.height);
  };

  return (
    <section className="size-guide" id="size-guide" aria-label="Kalkulator dan panduan ukuran anak">
      <div className="section-head" data-reveal>
        <div>
          <h2>Cek ukuran anak</h2>
        </div>
        <p className="section-note">Geser pengukur atau pilih cepat usia si kecil</p>
      </div>

      <div className="size-guide-inner">
        <div className="size-calc-card" data-reveal>
          <div className="size-calc-head">
            <h3>Kalkulator ukuran</h3>
            <div className="size-presets" role="group" aria-label="Pilihan cepat usia anak">
              {AGE_PRESETS.map((p) => {
                const isActive = age === p.age && weight === p.weight && height === p.height;
                return (
                  <button
                    key={p.label}
                    type="button"
                    className={`size-preset-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => applyPreset(p)}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form id="sizeCalcForm" className="size-calc-form" noValidate onSubmit={(e) => e.preventDefault()}>
            <div className="slider-field">
              <div className="slider-field-head">
                <label htmlFor="calcAge">Usia anak</label>
                <div className="stepper-group">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Kurangi usia"
                    onClick={() => setAge((v) => Math.max(1, v - 1))}
                  >
                    −
                  </button>
                  <span className="slider-value">{age} thn</span>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Tambah usia"
                    onClick={() => setAge((v) => Math.min(12, v + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                type="range"
                id="calcAge"
                className="size-slider"
                min="1"
                max="12"
                step="1"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
              />
            </div>

            <div className="slider-field">
              <div className="slider-field-head">
                <label htmlFor="calcWeight">Berat badan</label>
                <div className="stepper-group">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Kurangi berat"
                    onClick={() => setWeight((v) => Math.max(8, Number((v - 0.5).toFixed(1))))}
                  >
                    −
                  </button>
                  <span className="slider-value">{weight} kg</span>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Tambah berat"
                    onClick={() => setWeight((v) => Math.min(40, Number((v + 0.5).toFixed(1))))}
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                type="range"
                id="calcWeight"
                className="size-slider"
                min="8"
                max="40"
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
              />
            </div>

            <div className="slider-field">
              <div className="slider-field-head">
                <label htmlFor="calcHeight">Tinggi badan</label>
                <div className="stepper-group">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Kurangi tinggi"
                    onClick={() => setHeight((v) => Math.max(75, v - 1))}
                  >
                    −
                  </button>
                  <span className="slider-value">{height} cm</span>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Tambah tinggi"
                    onClick={() => setHeight((v) => Math.min(150, v + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
              <input
                type="range"
                id="calcHeight"
                className="size-slider"
                min="75"
                max="150"
                step="1"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
              />
            </div>

            <div className="calc-fit-row" role="radiogroup" aria-label="Preferensi potongan pakaian">
              <span className="calc-fit-label">Potongan:</span>
              <div className="calc-fit-options">
                <label className="fit-chip">
                  <input
                    type="radio"
                    name="fitPref"
                    value="regular"
                    checked={fitPref === 'regular'}
                    onChange={() => setFitPref('regular')}
                  />
                  <span>Pas di badan</span>
                </label>
                <label className="fit-chip">
                  <input
                    type="radio"
                    name="fitPref"
                    value="loose"
                    checked={fitPref === 'loose'}
                    onChange={() => setFitPref('loose')}
                  />
                  <span>Agak longgar (+1 ukuran)</span>
                </label>
              </div>
            </div>
          </form>

          <div className="size-calc-result" id="sizeCalcResult" aria-live="polite">
            <div className="size-scale-track" aria-hidden="true">
              {tiers.map((t, i) => (
                <span
                  key={t.code}
                  className={`size-scale-step${i === result.bestIdx ? ' is-current' : ''}`}
                >
                  {t.code.split(' ')[0]}
                </span>
              ))}
            </div>

            <div className="result-badge-wrap">
              <span className="result-kicker">Rekomendasi</span>
              <strong key={result.code} className="result-size" id="calcResultSize">
                Ukuran {result.code}
              </strong>
            </div>
            <div className="result-body">
              <p className="result-desc" id="calcResultDesc">
                {result.desc}
              </p>
              <a href={result.waUrl} target="_blank" rel="noopener noreferrer" className="result-wa-link" id="calcWaLink">
                Tanya ukuran via WhatsApp →
              </a>
            </div>
          </div>
        </div>

        <div className="size-table-card" data-reveal style={{ '--stagger': '90ms' }}>
          <div className="size-table-wrap">
            <table className="size-table">
              <caption>Tabel ukuran standar LITTLESTU (S – 5L)</caption>
              <thead>
                <tr>
                  <th scope="col">Ukuran</th>
                  <th scope="col">Usia</th>
                  <th scope="col">Tinggi badan</th>
                  <th scope="col">Berat badan</th>
                </tr>
              </thead>
              <tbody>
                {sizeGuides.map((sg) => (
                  <tr
                    key={sg.id}
                    data-size-row={sg.size_code}
                    className={sg.size_code === result.code ? 'is-highlighted' : ''}
                  >
                    <td>
                      <strong>{sg.size_code}</strong>
                    </td>
                    <td>{sg.age_range}</td>
                    <td>{sg.height_range}</td>
                    <td>{sg.weight_range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="size-table-note">
            Baris tersorot mengikuti hasil kalkulator. Toleransi jahitan 1–2 cm.
          </p>
        </div>
      </div>
    </section>
  );
}
