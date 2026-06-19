import { Link } from 'react-router-dom';
import { Plus, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getChildSummary } from '../utils/vaccineUtils.js';
import { ageLabel } from '../utils/dateUtils.js';
import ChildAvatar from '../components/ChildAvatar.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Header from '../components/Header.jsx';
import styles from './Children.module.css';

export default function Children() {
  const { children, records } = useApp();

  return (
    <div className={styles.page}>
      <Header
        title="Crianças"
        actions={
          <Link to="/children/new" className={styles.addBtn}>
            <Plus size={18} />
          </Link>
        }
      />
      <main className={styles.main}>
        {children.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>👶</div>
            <h3>Nenhuma criança cadastrada</h3>
            <p>Adicione uma criança para acompanhar sua jornada de vacinação.</p>
            <Link to="/children/new" className={styles.emptyBtn}>
              <Plus size={16} /> Adicionar criança
            </Link>
          </div>
        ) : (
          <div className={styles.list}>
            {children.map((child) => {
              const summary = getChildSummary(child, records);
              return (
                <Link key={child.id} to={`/children/${child.id}`} className={styles.card}>
                  <ChildAvatar child={child} size={52} />
                  <div className={styles.info}>
                    <div className={styles.name}>{child.name}</div>
                    <div className={styles.age}>{ageLabel(child.birthDate)}</div>
                    <StatusBadge status={summary.statusLevel} />
                  </div>
                  <ProgressRing done={summary.done} total={summary.total} size={56} />
                  <ChevronRight size={18} color="#c8bfb5" />
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
