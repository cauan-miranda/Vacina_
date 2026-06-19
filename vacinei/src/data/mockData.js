// Simulates today offset to give realistic demo data
const today = new Date();
const daysAgo = (d) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() - d);
  return dt.toISOString().split('T')[0];
};
const monthsAgo = (m) => {
  const dt = new Date(today);
  dt.setMonth(dt.getMonth() - m);
  return dt.toISOString().split('T')[0];
};

export const INITIAL_CHILDREN = [
  {
    id: 'c1',
    name: 'Sofia',
    birthDate: monthsAgo(14),
    gender: 'F',
    bloodType: 'O+',
    avatar: null,
  },
  {
    id: 'c2',
    name: 'Miguel',
    birthDate: monthsAgo(36),
    gender: 'M',
    bloodType: 'A+',
    avatar: null,
  },
  {
    id: 'c3',
    name: 'Laura',
    birthDate: monthsAgo(7),
    gender: 'F',
    bloodType: 'B-',
    avatar: null,
  },
];

// Records: dose applied
export const INITIAL_RECORDS = [
  // Sofia (14 months) — mostly up to date, but SCR 2nd dose not yet
  { id: 'r1', childId: 'c1', vaccineId: 'bcg', dose: 1, appliedDate: monthsAgo(14), healthUnit: 'UBS Central', batch: 'BCG-2023-A' },
  { id: 'r2', childId: 'c1', vaccineId: 'hep_b', dose: 1, appliedDate: monthsAgo(14), healthUnit: 'UBS Central', batch: 'HB-2023-01' },
  { id: 'r3', childId: 'c1', vaccineId: 'hep_b', dose: 2, appliedDate: monthsAgo(13), healthUnit: 'UBS Central', batch: 'HB-2023-02' },
  { id: 'r4', childId: 'c1', vaccineId: 'pentavalente', dose: 1, appliedDate: monthsAgo(12), healthUnit: 'UBS Central', batch: 'PENTA-01' },
  { id: 'r5', childId: 'c1', vaccineId: 'vip', dose: 1, appliedDate: monthsAgo(12), healthUnit: 'UBS Central', batch: 'VIP-01' },
  { id: 'r6', childId: 'c1', vaccineId: 'pneumo', dose: 1, appliedDate: monthsAgo(12), healthUnit: 'UBS Central', batch: 'PNM-01' },
  { id: 'r7', childId: 'c1', vaccineId: 'rotavirus', dose: 1, appliedDate: monthsAgo(12), healthUnit: 'UBS Central', batch: 'ROTA-01' },
  { id: 'r8', childId: 'c1', vaccineId: 'meningo_c', dose: 1, appliedDate: monthsAgo(11), healthUnit: 'UBS Norte', batch: 'MENIN-01' },
  { id: 'r9', childId: 'c1', vaccineId: 'pentavalente', dose: 2, appliedDate: monthsAgo(10), healthUnit: 'UBS Norte', batch: 'PENTA-02' },
  { id: 'r10', childId: 'c1', vaccineId: 'vip', dose: 2, appliedDate: monthsAgo(10), healthUnit: 'UBS Norte', batch: 'VIP-02' },
  { id: 'r11', childId: 'c1', vaccineId: 'pneumo', dose: 2, appliedDate: monthsAgo(10), healthUnit: 'UBS Norte', batch: 'PNM-02' },
  { id: 'r12', childId: 'c1', vaccineId: 'rotavirus', dose: 2, appliedDate: monthsAgo(10), healthUnit: 'UBS Norte', batch: 'ROTA-02' },
  { id: 'r13', childId: 'c1', vaccineId: 'meningo_c', dose: 2, appliedDate: monthsAgo(9), healthUnit: 'UBS Norte', batch: 'MENIN-02' },
  { id: 'r14', childId: 'c1', vaccineId: 'hep_b', dose: 3, appliedDate: monthsAgo(8), healthUnit: 'UBS Central', batch: 'HB-2024-03' },
  { id: 'r15', childId: 'c1', vaccineId: 'pentavalente', dose: 3, appliedDate: monthsAgo(8), healthUnit: 'UBS Central', batch: 'PENTA-03' },
  { id: 'r16', childId: 'c1', vaccineId: 'vip', dose: 3, appliedDate: monthsAgo(8), healthUnit: 'UBS Central', batch: 'VIP-03' },
  { id: 'r17', childId: 'c1', vaccineId: 'influenza', dose: 1, appliedDate: monthsAgo(8), healthUnit: 'UBS Central', batch: 'FLU-24' },
  { id: 'r18', childId: 'c1', vaccineId: 'febre_amarela', dose: 1, appliedDate: monthsAgo(5), healthUnit: 'UBS Central', batch: 'FA-24' },
  { id: 'r19', childId: 'c1', vaccineId: 'meningo_c', dose: 3, appliedDate: monthsAgo(2), healthUnit: 'UBS Central', batch: 'MENIN-03' },
  { id: 'r20', childId: 'c1', vaccineId: 'scr', dose: 1, appliedDate: monthsAgo(2), healthUnit: 'UBS Central', batch: 'SCR-01' },
  { id: 'r21', childId: 'c1', vaccineId: 'varicela', dose: 1, appliedDate: monthsAgo(2), healthUnit: 'UBS Central', batch: 'VAR-01' },
  { id: 'r22', childId: 'c1', vaccineId: 'hep_a', dose: 1, appliedDate: monthsAgo(2), healthUnit: 'UBS Central', batch: 'HEPA-01' },
  { id: 'r23', childId: 'c1', vaccineId: 'pneumo', dose: 3, appliedDate: monthsAgo(2), healthUnit: 'UBS Central', batch: 'PNM-03' },

  // Miguel (36 months) — complete, up to 15 months done
  { id: 'r30', childId: 'c2', vaccineId: 'bcg', dose: 1, appliedDate: monthsAgo(36), healthUnit: 'Maternidade São Lucas', batch: 'BCG-2022' },
  { id: 'r31', childId: 'c2', vaccineId: 'hep_b', dose: 1, appliedDate: monthsAgo(36), healthUnit: 'Maternidade São Lucas', batch: 'HB-2022-01' },
  { id: 'r32', childId: 'c2', vaccineId: 'hep_b', dose: 2, appliedDate: monthsAgo(35), healthUnit: 'UBS Sul', batch: 'HB-2022-02' },
  { id: 'r33', childId: 'c2', vaccineId: 'pentavalente', dose: 1, appliedDate: monthsAgo(34), healthUnit: 'UBS Sul', batch: 'PENTA-M01' },
  { id: 'r34', childId: 'c2', vaccineId: 'vip', dose: 1, appliedDate: monthsAgo(34), healthUnit: 'UBS Sul', batch: 'VIP-M01' },
  { id: 'r35', childId: 'c2', vaccineId: 'pneumo', dose: 1, appliedDate: monthsAgo(34), healthUnit: 'UBS Sul', batch: 'PNM-M01' },
  { id: 'r36', childId: 'c2', vaccineId: 'rotavirus', dose: 1, appliedDate: monthsAgo(34), healthUnit: 'UBS Sul', batch: 'ROTA-M01' },
  { id: 'r37', childId: 'c2', vaccineId: 'meningo_c', dose: 1, appliedDate: monthsAgo(33), healthUnit: 'UBS Sul', batch: 'MENIN-M01' },
  { id: 'r38', childId: 'c2', vaccineId: 'pentavalente', dose: 2, appliedDate: monthsAgo(32), healthUnit: 'UBS Sul', batch: 'PENTA-M02' },
  { id: 'r39', childId: 'c2', vaccineId: 'vip', dose: 2, appliedDate: monthsAgo(32), healthUnit: 'UBS Sul', batch: 'VIP-M02' },
  { id: 'r40', childId: 'c2', vaccineId: 'pneumo', dose: 2, appliedDate: monthsAgo(32), healthUnit: 'UBS Sul', batch: 'PNM-M02' },
  { id: 'r41', childId: 'c2', vaccineId: 'rotavirus', dose: 2, appliedDate: monthsAgo(32), healthUnit: 'UBS Sul', batch: 'ROTA-M02' },
  { id: 'r42', childId: 'c2', vaccineId: 'meningo_c', dose: 2, appliedDate: monthsAgo(31), healthUnit: 'UBS Sul', batch: 'MENIN-M02' },
  { id: 'r43', childId: 'c2', vaccineId: 'hep_b', dose: 3, appliedDate: monthsAgo(30), healthUnit: 'UBS Sul', batch: 'HB-2022-03' },
  { id: 'r44', childId: 'c2', vaccineId: 'pentavalente', dose: 3, appliedDate: monthsAgo(30), healthUnit: 'UBS Sul', batch: 'PENTA-M03' },
  { id: 'r45', childId: 'c2', vaccineId: 'vip', dose: 3, appliedDate: monthsAgo(30), healthUnit: 'UBS Sul', batch: 'VIP-M03' },
  { id: 'r46', childId: 'c2', vaccineId: 'influenza', dose: 1, appliedDate: monthsAgo(30), healthUnit: 'UBS Sul', batch: 'FLU-22' },
  { id: 'r47', childId: 'c2', vaccineId: 'febre_amarela', dose: 1, appliedDate: monthsAgo(27), healthUnit: 'UBS Sul', batch: 'FA-22' },
  { id: 'r48', childId: 'c2', vaccineId: 'meningo_c', dose: 3, appliedDate: monthsAgo(24), healthUnit: 'UBS Sul', batch: 'MENIN-M03' },
  { id: 'r49', childId: 'c2', vaccineId: 'scr', dose: 1, appliedDate: monthsAgo(24), healthUnit: 'UBS Sul', batch: 'SCR-M01' },
  { id: 'r50', childId: 'c2', vaccineId: 'varicela', dose: 1, appliedDate: monthsAgo(24), healthUnit: 'UBS Sul', batch: 'VAR-M01' },
  { id: 'r51', childId: 'c2', vaccineId: 'hep_a', dose: 1, appliedDate: monthsAgo(24), healthUnit: 'UBS Sul', batch: 'HEPA-M01' },
  { id: 'r52', childId: 'c2', vaccineId: 'pneumo', dose: 3, appliedDate: monthsAgo(24), healthUnit: 'UBS Sul', batch: 'PNM-M03' },
  { id: 'r53', childId: 'c2', vaccineId: 'dtp', dose: 1, appliedDate: monthsAgo(21), healthUnit: 'UBS Sul', batch: 'DTP-M01' },
  { id: 'r54', childId: 'c2', vaccineId: 'hep_a', dose: 2, appliedDate: monthsAgo(18), healthUnit: 'UBS Sul', batch: 'HEPA-M02' },
  { id: 'r55', childId: 'c2', vaccineId: 'scr', dose: 2, appliedDate: monthsAgo(21), healthUnit: 'UBS Sul', batch: 'SCR-M02' },
  { id: 'r56', childId: 'c2', vaccineId: 'varicela', dose: 2, appliedDate: monthsAgo(21), healthUnit: 'UBS Sul', batch: 'VAR-M02' },

  // Laura (7 months) — several pending/overdue
  { id: 'r60', childId: 'c3', vaccineId: 'bcg', dose: 1, appliedDate: monthsAgo(7), healthUnit: 'Maternidade Vida', batch: 'BCG-2024' },
  { id: 'r61', childId: 'c3', vaccineId: 'hep_b', dose: 1, appliedDate: monthsAgo(7), healthUnit: 'Maternidade Vida', batch: 'HB-2024-01' },
  { id: 'r62', childId: 'c3', vaccineId: 'hep_b', dose: 2, appliedDate: monthsAgo(6), healthUnit: 'UBS Leste', batch: 'HB-2024-02' },
  { id: 'r63', childId: 'c3', vaccineId: 'pentavalente', dose: 1, appliedDate: monthsAgo(5), healthUnit: 'UBS Leste', batch: 'PENTA-L01' },
  { id: 'r64', childId: 'c3', vaccineId: 'vip', dose: 1, appliedDate: monthsAgo(5), healthUnit: 'UBS Leste', batch: 'VIP-L01' },
  { id: 'r65', childId: 'c3', vaccineId: 'pneumo', dose: 1, appliedDate: monthsAgo(5), healthUnit: 'UBS Leste', batch: 'PNM-L01' },
  // Rotavirus dose 1 was NOT given (overdue — should have been at 2 months)
  // Meningo C dose 1 was NOT given (overdue — should have been at 3 months)
  { id: 'r66', childId: 'c3', vaccineId: 'pentavalente', dose: 2, appliedDate: monthsAgo(3), healthUnit: 'UBS Leste', batch: 'PENTA-L02' },
  { id: 'r67', childId: 'c3', vaccineId: 'vip', dose: 2, appliedDate: monthsAgo(3), healthUnit: 'UBS Leste', batch: 'VIP-L02' },
  // Pneumo dose 2, Meningo C dose 2 NOT given (overdue)
];

export const INITIAL_CAMPAIGNS = [
  {
    id: 'camp1',
    name: 'Campanha Nacional de Multivacinação',
    description: 'Atualização da caderneta de vacinação para crianças de 0 a 5 anos. Leve a caderneta de vacinação e qualquer documento de identificação.',
    targetAgeMin: 0,
    targetAgeMax: 60,
    startDate: daysAgo(5),
    endDate: (() => { const d = new Date(today); d.setDate(d.getDate() + 20); return d.toISOString().split('T')[0]; })(),
    vaccineIds: ['scr', 'varicela', 'pneumo', 'meningo_c'],
    location: 'UBS e postos de saúde de todo o município',
    active: true,
    color: '#ABC270',
  },
  {
    id: 'camp2',
    name: 'Campanha de Influenza Infantil',
    description: 'Vacinação contra gripe para crianças de 6 meses a 5 anos. A vacina protege contra os vírus influenza circulantes nesta temporada.',
    targetAgeMin: 6,
    targetAgeMax: 60,
    startDate: daysAgo(15),
    endDate: (() => { const d = new Date(today); d.setDate(d.getDate() + 10); return d.toISOString().split('T')[0]; })(),
    vaccineIds: ['influenza'],
    location: 'Todas as UBS do município e shoppings parceiros',
    active: true,
    color: '#FEC868',
  },
  {
    id: 'camp3',
    name: 'Campanha de Sarampo',
    description: 'Intensificação da vacinação contra sarampo. Meta de cobertura de 95% em menores de 5 anos.',
    targetAgeMin: 12,
    targetAgeMax: 60,
    startDate: daysAgo(30),
    endDate: daysAgo(2),
    vaccineIds: ['scr'],
    location: 'UBS regionais',
    active: false,
    color: '#FDA769',
  },
];
