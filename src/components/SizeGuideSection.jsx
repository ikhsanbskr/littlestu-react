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

export default function SizeGuideSection({ sizeGuides, waNumber }) {
  const [ageInput, setAgeInput] = useState('4');
  const [weightInput, setWeightInput] = useState('17');
  const [heightInput, setHeightInput] = useState('104');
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
    const age = parseFloat(ageInput) || 4;
    const weight = parseFloat(weightInput) || 17;
    const height = parseFloat(heightInput) || 104;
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
    const waText = `Halo Admin LITTLESTU, saya ingin konsultasi ukuran baju anak (Usia: ${age} thn, Tinggi: ${height} cm, Berat: ${weight} kg). Hasil kalkulator merekomendasikan *Ukuran ${tier.code}*. Apakah sudah pas?`;

    return {
      code: tier.code,
      desc: `Cocok untuk tinggi ~${height} cm & berat ~${weight} kg (${
        loosePref ? 'potongan agak longgar' : `estimasi usia ${tier.ageLabel}`
      }).`,
      waUrl: buildWaUrl(waNumber, waText),
    };
  }, [ageInput, weightInput, heightInput, fitPref, tiers, waNumber]);

  return (
    <section className="size-guide" id="size-guide" aria-label="Kalkulator dan panduan ukuran anak">
      <div className="section-head">
        <div>
          <p className="section-eyebrow">Smart Size Finder</p>
          <h2>Kalkulator &amp; Panduan Ukuran Anak</h2>
        </div>
        <p className="section-note">Masukkan tinggi dan berat badan si kecil untuk rekomendasi instan</p>
      </div>

      <div className="size-guide-inner">
        <div className="size-calc-card reveal">
          <div className="size-calc-head">
            <span className="calc-badge">Rekomendasi Otomatis</span>
            <h3>Cek Ukuran Terbaik Si Kecil</h3>
            <p>Sesuaikan dengan postur anak agar nyaman dipakai bergerak seharian.</p>
          </div>

          <form id="sizeCalcForm" className="size-calc-form" noValidate onSubmit={(e) => e.preventDefault()}>
            <div className="calc-row">
              <div className="calc-field">
                <label htmlFor="calcAge">Usia Anak (Tahun)</label>
                <input
                  type="number"
                  id="calcAge"
                  min="1"
                  max="14"
                  step="1"
                  value={ageInput}
                  onChange={(e) => setAgeInput(e.target.value)}
                />
              </div>
              <div className="calc-field">
                <label htmlFor="calcWeight">Berat Badan (kg)</label>
                <input
                  type="number"
                  id="calcWeight"
                  min="8"
                  max="45"
                  step="0.5"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                />
              </div>
              <div className="calc-field">
                <label htmlFor="calcHeight">Tinggi Badan (cm)</label>
                <input
                  type="number"
                  id="calcHeight"
                  min="75"
                  max="155"
                  step="1"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                />
              </div>
            </div>

            <div className="calc-fit-row" role="radiogroup" aria-label="Preferensi potongan pakaian">
              <span className="calc-fit-label">Preferensi Potongan:</span>
              <div className="calc-fit-options">
                <label className="fit-chip">
                  <input
                    type="radio"
                    name="fitPref"
                    value="regular"
                    checked={fitPref === 'regular'}
                    onChange={() => setFitPref('regular')}
                  />
                  <span>Pas di Badan (Regular)</span>
                </label>
                <label className="fit-chip">
                  <input
                    type="radio"
                    name="fitPref"
                    value="loose"
                    checked={fitPref === 'loose'}
                    onChange={() => setFitPref('loose')}
                  />
                  <span>Agak Longgar (+1 Size)</span>
                </label>
              </div>
            </div>
          </form>

          <div className="size-calc-result" id="sizeCalcResult" aria-live="polite">
            <div className="result-badge-wrap">
              <span className="result-kicker">Rekomendasi Kami</span>
              <strong className="result-size" id="calcResultSize">
                Ukuran {result.code}
              </strong>
            </div>
            <div className="result-body">
              <p className="result-desc" id="calcResultDesc">
                {result.desc}
              </p>
              <a href={result.waUrl} target="_blank" rel="noopener noreferrer" className="result-wa-link" id="calcWaLink">
                Konsultasikan ukuran ini via WhatsApp →
              </a>
            </div>
          </div>
        </div>

        <div className="size-table-card reveal">
          <div className="size-table-wrap">
            <table className="size-table">
              <caption>Tabel Referensi Standar LITTLESTU (S – 5L)</caption>
              <thead>
                <tr>
                  <th scope="col">Ukuran</th>
                  <th scope="col">Estimasi Usia</th>
                  <th scope="col">Tinggi Badan</th>
                  <th scope="col">Berat Badan</th>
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
            *Baris yang disorot menyesuaikan hasil kalkulator di samping. Toleransi jahitan 1–2 cm.
          </p>
        </div>
      </div>
    </section>
  );
}
