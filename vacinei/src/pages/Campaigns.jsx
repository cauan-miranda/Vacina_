import { Megaphone, Calendar, MapPin, Syringe } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getVaccineById } from '../data/vaccines.js';
import { formatDate, daysUntil } from '../utils/dateUtils.js';
import Header from '../components/Header.jsx';
import styles from './Campaigns.module.css';

export default function Campaigns() {
  const { campaigns } = useApp();
  const today = new Date().toISOString().split('T')[0];

  const active = campaigns.filter((c) => c.active && c.endDate >= today);
  const past = campaigns.filter((c) => !c.active || c.endDate < today);

  function CampaignCard({ campaign }) {
    const isActive = campaign.active && campaign.endDate >= today;
    const days = daysUntil(campaign.endDate);
    const ageRange =
      campaign.targetAgeMin === 0 && campaign.targetAgeMax >= 60
        ? 'Todas as idades'
        : campaign.targetAgeMin < 12
        ? `${campaign.targetAgeMin}m – ${campaign.targetAgeMax >= 12 ? Math.floor(campaign.targetAgeMax / 12) + ' anos' : campaign.targetAgeMax + 'm'}`
        : `${Math.floor(campaign.targetAgeMin / 12)}–${Math.floor(campaign.targetAgeMax / 12)} anos`;

    return (
      <div className={`${styles.card} ${isActive ? styles.cardActive : styles.cardPast}`}
        style={{ borderTopColor: campaign.color }}>
        <div className={styles.cardHeader}>
          <Megaphone size={18} style={{ color: campaign.color }} />
          <span className={styles.cardTitle}>{campaign.name}</span>
          {isActive ? (
            <span className={styles.badge} style={{ background: campaign.color }}>
              {days > 0 ? `${days}d` : 'Encerra hoje'}
            </span>
          ) : (
            <span className={styles.badgePast}>Encerrada</span>
          )}
        </div>

        <p className={styles.cardDesc}>{campaign.description}</p>

        <div className={styles.meta}>
          <div className={styles.metaRow}>
            <Calendar size={14} />
            <span>{formatDate(campaign.startDate)} – {formatDate(campaign.endDate)}</span>
          </div>
          <div className={styles.metaRow}>
            <MapPin size={14} />
            <span>{campaign.location}</span>
          </div>
          <div className={styles.metaRow}>
            <Syringe size={14} />
            <span>
              {campaign.vaccineIds.map((id) => getVaccineById(id)?.name).filter(Boolean).join(', ')}
            </span>
          </div>
        </div>

        <div className={styles.ageTag}>Faixa etária: {ageRange}</div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Header title="Campanhas de Vacinação" />

      <main className={styles.main}>
        {active.length > 0 && (
          <section>
            <h2 className={styles.sectionTitle}>Campanhas ativas</h2>
            <div className={styles.list}>
              {active.map((c) => <CampaignCard key={c.id} campaign={c} />)}
            </div>
          </section>
        )}

        {past.length > 0 && (
          <section>
            <h2 className={styles.sectionTitle}>Encerradas</h2>
            <div className={styles.list}>
              {past.map((c) => <CampaignCard key={c.id} campaign={c} />)}
            </div>
          </section>
        )}

        {campaigns.length === 0 && (
          <div className={styles.empty}>
            <Megaphone size={40} color="#c8bfb5" />
            <p>Nenhuma campanha disponível no momento.</p>
          </div>
        )}
      </main>
    </div>
  );
}
