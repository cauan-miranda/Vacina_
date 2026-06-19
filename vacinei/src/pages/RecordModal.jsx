import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { getVaccineById } from '../data/vaccines.js';
import styles from './RecordModal.module.css';

export default function RecordModal({ childId, vaccineId, dose, doseLabel, onClose }) {
  const { addRecord } = useApp();
  const vaccine = getVaccineById(vaccineId);
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    appliedDate: today,
    healthUnit: '',
    batch: '',
  });

  function handleSubmit(e) {
    e.preventDefault();
    addRecord({
      id: `r_${Date.now()}`,
      childId,
      vaccineId,
      dose,
      appliedDate: form.appliedDate,
      healthUnit: form.healthUnit,
      batch: form.batch,
    });
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <h3>{vaccine?.name} — {doseLabel}</h3>
            <p>{vaccine?.fullName}</p>
          </div>
          <button className={styles.close} onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Data de aplicação *
            <input
              type="date"
              value={form.appliedDate}
              max={today}
              required
              onChange={(e) => setForm({ ...form, appliedDate: e.target.value })}
            />
          </label>
          <label>
            Unidade de saúde
            <input
              type="text"
              placeholder="Ex: UBS Central"
              value={form.healthUnit}
              onChange={(e) => setForm({ ...form, healthUnit: e.target.value })}
            />
          </label>
          <label>
            Lote da vacina
            <input
              type="text"
              placeholder="Ex: BCG-2024-A"
              value={form.batch}
              onChange={(e) => setForm({ ...form, batch: e.target.value })}
            />
          </label>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancelar</button>
            <button type="submit" className={styles.submitBtn}>Registrar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
