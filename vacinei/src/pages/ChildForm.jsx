import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Header from '../components/Header.jsx';
import styles from './ChildForm.module.css';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Não sei'];

export default function ChildForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { children, addChild, updateChild } = useApp();

  const editing = children.find((c) => c.id === id);

  const [form, setForm] = useState({
    name: editing?.name || '',
    birthDate: editing?.birthDate || '',
    gender: editing?.gender || 'F',
    bloodType: editing?.bloodType || '',
  });

  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Nome é obrigatório';
    if (!form.birthDate) e.birthDate = 'Data de nascimento é obrigatória';
    else if (new Date(form.birthDate) > new Date()) e.birthDate = 'Data não pode ser no futuro';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }

    if (editing) {
      updateChild({ ...editing, ...form });
      navigate(`/children/${id}`);
    } else {
      const newChild = { id: `c_${Date.now()}`, ...form };
      addChild(newChild);
      navigate('/children');
    }
  }

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  return (
    <div className={styles.page}>
      <Header title={editing ? 'Editar criança' : 'Nova criança'} back />
      <main className={styles.main}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Nome completo *
            <input
              type="text"
              placeholder="Ex: Maria Luísa"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              className={errors.name ? styles.inputError : ''}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </label>

          <label>
            Data de nascimento *
            <input
              type="date"
              value={form.birthDate}
              max={new Date().toISOString().split('T')[0]}
              onChange={(e) => set('birthDate', e.target.value)}
              className={errors.birthDate ? styles.inputError : ''}
            />
            {errors.birthDate && <span className={styles.error}>{errors.birthDate}</span>}
          </label>

          <div>
            <span className={styles.groupLabel}>Sexo</span>
            <div className={styles.radioGroup}>
              {[['F', 'Feminino'], ['M', 'Masculino']].map(([val, lbl]) => (
                <label key={val} className={`${styles.radioCard} ${form.gender === val ? styles.radioActive : ''}`}>
                  <input type="radio" name="gender" value={val} checked={form.gender === val} onChange={() => set('gender', val)} />
                  {lbl}
                </label>
              ))}
            </div>
          </div>

          <label>
            Tipo sanguíneo
            <select value={form.bloodType} onChange={(e) => set('bloodType', e.target.value)}>
              <option value="">Selecionar</option>
              {BLOOD_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>

          <button type="submit" className={styles.submitBtn}>
            {editing ? 'Salvar alterações' : 'Cadastrar criança'}
          </button>
        </form>
      </main>
    </div>
  );
}
