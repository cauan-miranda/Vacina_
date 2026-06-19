import { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { VACCINES } from '../data/vaccines.js';
import Header from '../components/Header.jsx';
import styles from './Vaccines.module.css';

function ageMonthsLabel(months) {
  if (months === 0) return 'Ao nascer';
  if (months < 12) return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (m === 0) return `${y} ${y === 1 ? 'ano' : 'anos'}`;
  return `${y}a ${m}m`;
}

export default function Vaccines() {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  const filtered = VACCINES.filter(
    (v) =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <Header title="Vacinas" />
      <main className={styles.main}>
        <div className={styles.searchBox}>
          <Search size={16} color="#aaa" />
          <input
            type="text"
            placeholder="Buscar vacina..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.list}>
          {filtered.map((vaccine) => {
            const isOpen = expanded === vaccine.id;
            return (
              <div key={vaccine.id} className={styles.card} style={{ borderLeftColor: vaccine.color }}>
                <button
                  className={styles.cardHeader}
                  onClick={() => setExpanded(isOpen ? null : vaccine.id)}
                >
                  <div
                    className={styles.colorDot}
                    style={{ background: vaccine.color }}
                  />
                  <div className={styles.cardMeta}>
                    <span className={styles.cardName}>{vaccine.name}</span>
                    <span className={styles.cardFull}>{vaccine.fullName}</span>
                  </div>
                  <span className={styles.doseCount}>{vaccine.doses} {vaccine.doses === 1 ? 'dose' : 'doses'}</span>
                  {isOpen ? <ChevronUp size={16} color="#888" /> : <ChevronDown size={16} color="#888" />}
                </button>

                {isOpen && (
                  <div className={styles.cardBody}>
                    <p className={styles.desc}>{vaccine.description}</p>
                    <div className={styles.schedule}>
                      <span className={styles.scheduleTitle}>Calendário</span>
                      {vaccine.schedule.map((s) => (
                        <div key={s.dose} className={styles.scheduleRow}>
                          <span
                            className={styles.scheduleDot}
                            style={{ background: vaccine.color }}
                          />
                          <span className={styles.scheduleLabel}>{s.label}</span>
                          <span className={styles.scheduleAge}>{ageMonthsLabel(s.ageMonths)}</span>
                        </div>
                      ))}
                    </div>
                    {vaccine.annual && (
                      <div className={styles.annualNote}>Recomendada anualmente</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className={styles.noResults}>Nenhuma vacina encontrada.</div>
          )}
        </div>
      </main>
    </div>
  );
}
