import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Edit2, Trash2, CheckCircle, Clock, AlertCircle, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getChildSummary, getApplicableCampaigns } from '../utils/vaccineUtils.js';
import { ageLabel, formatDate, scheduledDate } from '../utils/dateUtils.js';
import { getVaccineById } from '../data/vaccines.js';
import ChildAvatar from '../components/ChildAvatar.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Header from '../components/Header.jsx';
import RecordModal from './RecordModal.jsx';
import styles from './ChildDetail.module.css';

const STATUS_ICONS = {
  done: <CheckCircle size={18} color="#ABC270" />,
  overdue: <AlertCircle size={18} color="#FDA769" />,
  upcoming: <Clock size={18} color="#FEC868" />,
};

export default function ChildDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { children, records, campaigns, removeChild, removeRecord } = useApp();
  const [filter, setFilter] = useState('all');
  const [expandedVaccine, setExpandedVaccine] = useState(null);
  const [recordModal, setRecordModal] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const child = children.find((c) => c.id === id);
  if (!child) return <div className={styles.notFound}>Criança não encontrada.</div>;

  const summary = getChildSummary(child, records);
  const childCampaigns = getApplicableCampaigns(child, campaigns);

  const grouped = {};
  for (const item of summary.schedule) {
    if (!grouped[item.vaccineId]) grouped[item.vaccineId] = { info: getVaccineById(item.vaccineId), doses: [] };
    grouped[item.vaccineId].doses.push(item);
  }

  const vaccineList = Object.values(grouped);
  const filtered = vaccineList.filter((v) => {
    if (filter === 'all') return true;
    return v.doses.some((d) => d.status === filter);
  });

  function handleDelete() {
    removeChild(id);
    navigate('/children');
  }

  return (
    <div className={styles.page}>
      <Header
        title={child.name}
        back
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to={`/children/${id}/edit`} className={styles.iconBtn}>
              <Edit2 size={18} />
            </Link>
            <button className={`${styles.iconBtn} ${styles.danger}`} onClick={() => setConfirmDelete(true)}>
              <Trash2 size={18} />
            </button>
          </div>
        }
      />

      <main className={styles.main}>
        {/* Profile card */}
        <div className={styles.profileCard}>
          <ChildAvatar child={child} size={64} />
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>{child.name}</div>
            <div className={styles.profileAge}>{ageLabel(child.birthDate)} • Nascido em {formatDate(child.birthDate)}</div>
            {child.bloodType && <div className={styles.profileBlood}>Tipo sanguíneo: <strong>{child.bloodType}</strong></div>}
          </div>
          <ProgressRing done={summary.done} total={summary.total} size={72} />
        </div>

        {/* Status strip */}
        <div className={styles.statusStrip}>
          <button
            className={`${styles.statPill} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            <span className={styles.pillNum}>{summary.total}</span>
            <span>Todas</span>
          </button>
          <button
            className={`${styles.statPill} ${filter === 'done' ? styles.active : ''}`}
            style={{ '--pill-color': '#ABC270' }}
            onClick={() => setFilter('done')}
          >
            <span className={styles.pillNum} style={{ color: '#ABC270' }}>{summary.done}</span>
            <span>Aplicadas</span>
          </button>
          <button
            className={`${styles.statPill} ${filter === 'overdue' ? styles.active : ''}`}
            style={{ '--pill-color': '#FDA769' }}
            onClick={() => setFilter('overdue')}
          >
            <span className={styles.pillNum} style={{ color: '#FDA769' }}>{summary.overdue}</span>
            <span>Atrasadas</span>
          </button>
          <button
            className={`${styles.statPill} ${filter === 'upcoming' ? styles.active : ''}`}
            style={{ '--pill-color': '#FEC868' }}
            onClick={() => setFilter('upcoming')}
          >
            <span className={styles.pillNum} style={{ color: '#FEC868' }}>{summary.upcoming}</span>
            <span>Previstas</span>
          </button>
        </div>

        {/* Campaigns */}
        {childCampaigns.length > 0 && (
          <div className={styles.campaignBox}>
            {childCampaigns.map((c) => (
              <Link key={c.id} to="/campaigns" className={styles.campaignRow} style={{ borderLeftColor: c.color }}>
                <strong>{c.name}</strong>
                <span>Encerra em {formatDate(c.endDate)}</span>
              </Link>
            ))}
          </div>
        )}

        {/* Vaccine list */}
        <div className={styles.vaccineList}>
          {filtered.length === 0 && (
            <div className={styles.noResults}>Nenhuma vacina nesta categoria.</div>
          )}
          {filtered.map((v) => {
            const worstStatus = v.doses.some((d) => d.status === 'overdue')
              ? 'overdue'
              : v.doses.some((d) => d.status === 'upcoming')
              ? 'upcoming'
              : 'done';
            const isOpen = expandedVaccine === v.info?.id;

            return (
              <div
                key={v.info?.id}
                className={`${styles.vaccineCard} ${styles[`border_${worstStatus}`]}`}
              >
                <button
                  className={styles.vaccineHeader}
                  onClick={() => setExpandedVaccine(isOpen ? null : v.info?.id)}
                >
                  <span className={styles.vaccineIcon}>{STATUS_ICONS[worstStatus]}</span>
                  <div className={styles.vaccineMeta}>
                    <span className={styles.vaccineName}>{v.info?.name || v.doses[0].vaccineName}</span>
                    <span className={styles.vaccineSubtitle}>
                      {v.doses.filter((d) => d.status === 'done').length}/{v.doses.length} doses
                    </span>
                  </div>
                  <StatusBadge status={worstStatus} />
                  {isOpen ? <ChevronUp size={16} color="#888" /> : <ChevronDown size={16} color="#888" />}
                </button>

                {isOpen && (
                  <div className={styles.doseList}>
                    {v.info?.description && (
                      <p className={styles.vaccineDesc}>{v.info.description}</p>
                    )}
                    {v.doses.map((dose) => (
                      <div key={dose.dose} className={`${styles.doseRow} ${styles[`dose_${dose.status}`]}`}>
                        <div className={styles.doseDot} />
                        <div className={styles.doseInfo}>
                          <span className={styles.doseLabel}>{dose.doseLabel}</span>
                          {dose.applied ? (
                            <span className={styles.doseDate}>
                              Aplicada em {formatDate(dose.appliedDate)}
                              {dose.appliedRecord?.healthUnit && ` — ${dose.appliedRecord.healthUnit}`}
                            </span>
                          ) : (
                            <span className={styles.doseDate}>
                              Prevista: {formatDate(dose.scheduledDate)}
                              {dose.overdue ? ' (ATRASADA)' : ''}
                            </span>
                          )}
                        </div>
                        {dose.applied ? (
                          <button
                            className={styles.removeRecord}
                            title="Remover registro"
                            onClick={() => dose.appliedRecord && removeRecord(dose.appliedRecord.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        ) : (
                          <button
                            className={styles.addRecord}
                            title="Registrar aplicação"
                            onClick={() => setRecordModal({ vaccineId: v.info?.id, dose: dose.dose, doseLabel: dose.doseLabel })}
                          >
                            <Plus size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {recordModal && (
        <RecordModal
          childId={id}
          vaccineId={recordModal.vaccineId}
          dose={recordModal.dose}
          doseLabel={recordModal.doseLabel}
          onClose={() => setRecordModal(null)}
        />
      )}

      {confirmDelete && (
        <div className={styles.overlay}>
          <div className={styles.dialog}>
            <h3>Remover {child.name}?</h3>
            <p>Todos os registros de vacinação serão apagados. Esta ação não pode ser desfeita.</p>
            <div className={styles.dialogBtns}>
              <button onClick={() => setConfirmDelete(false)} className={styles.cancelBtn}>Cancelar</button>
              <button onClick={handleDelete} className={styles.deleteBtn}>Remover</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
