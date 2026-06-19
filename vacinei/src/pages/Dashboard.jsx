import { Link } from 'react-router-dom';
import { Plus, AlertTriangle, Megaphone, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getChildSummary, getApplicableCampaigns } from '../utils/vaccineUtils.js';
import { ageLabel, formatDate, daysUntil } from '../utils/dateUtils.js';
import ChildAvatar from '../components/ChildAvatar.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Header from '../components/Header.jsx';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { children, records, campaigns } = useApp();

  const activeCampaigns = campaigns.filter((c) => {
    const today = new Date().toISOString().split('T')[0];
    return c.active && c.endDate >= today;
  });

  const allSummaries = children.map((child) => ({
    child,
    summary: getChildSummary(child, records),
    campaigns: getApplicableCampaigns(child, campaigns),
  }));

  const totalOverdue = allSummaries.reduce((acc, { summary }) => acc + summary.overdue, 0);

  return (
    <div className={styles.page}>
      <Header
        title="Vacinei"
        actions={
          <Link to="/children/new" className={styles.addBtn}>
            <Plus size={18} />
            <span>Criança</span>
          </Link>
        }
      />

      <main className={styles.main}>
        {/* Alert banner */}
        {totalOverdue > 0 && (
          <div className={styles.alertBanner}>
            <AlertTriangle size={18} />
            <span>
              {totalOverdue} {totalOverdue === 1 ? 'vacina atrasada' : 'vacinas atrasadas'} —{' '}
              <strong>verifique o calendário</strong>
            </span>
          </div>
        )}

        {/* Active campaigns strip */}
        {activeCampaigns.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <Megaphone size={16} />
              <span>Campanhas ativas</span>
              <Link to="/campaigns" className={styles.seeAll}>Ver todas</Link>
            </div>
            <div className={styles.campaignStrip}>
              {activeCampaigns.map((c) => (
                <div key={c.id} className={styles.campaignChip} style={{ borderColor: c.color }}>
                  <span
                    className={styles.campaignDot}
                    style={{ background: c.color }}
                  />
                  <span className={styles.campaignName}>{c.name}</span>
                  <span className={styles.campaignDays}>
                    {daysUntil(c.endDate) > 0 ? `${daysUntil(c.endDate)}d restantes` : 'Encerra hoje'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Children */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span>Minhas crianças</span>
            <Link to="/children" className={styles.seeAll}>Gerenciar</Link>
          </div>

          {children.length === 0 ? (
            <div className={styles.empty}>
              <p>Nenhuma criança cadastrada ainda.</p>
              <Link to="/children/new" className={styles.emptyBtn}>
                <Plus size={16} /> Adicionar criança
              </Link>
            </div>
          ) : (
            <div className={styles.childGrid}>
              {allSummaries.map(({ child, summary, campaigns: childCampaigns }) => (
                <Link key={child.id} to={`/children/${child.id}`} className={styles.childCard}>
                  <div className={styles.cardTop}>
                    <ChildAvatar child={child} size={52} />
                    <div className={styles.cardInfo}>
                      <div className={styles.cardName}>{child.name}</div>
                      <div className={styles.cardAge}>{ageLabel(child.birthDate)}</div>
                      <StatusBadge status={summary.statusLevel} />
                    </div>
                    <ProgressRing done={summary.done} total={summary.total} size={60} />
                  </div>

                  <div className={styles.cardStats}>
                    <div className={styles.stat}>
                      <span className={styles.statNum} style={{ color: '#ABC270' }}>{summary.done}</span>
                      <span className={styles.statLabel}>aplicadas</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum} style={{ color: '#FDA769' }}>{summary.overdue}</span>
                      <span className={styles.statLabel}>atrasadas</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.stat}>
                      <span className={styles.statNum} style={{ color: '#FEC868' }}>{summary.upcoming}</span>
                      <span className={styles.statLabel}>previstas</span>
                    </div>
                  </div>

                  {childCampaigns.length > 0 && (
                    <div className={styles.campaignAlert}>
                      <Megaphone size={13} />
                      <span>{childCampaigns.length} campanha{childCampaigns.length > 1 ? 's' : ''} ativa{childCampaigns.length > 1 ? 's' : ''} para {child.name.split(' ')[0]}</span>
                    </div>
                  )}

                  <div className={styles.cardArrow}>
                    <ChevronRight size={18} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
