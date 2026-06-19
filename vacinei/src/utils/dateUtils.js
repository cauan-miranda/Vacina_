export function ageInMonths(birthDate) {
  const birth = new Date(birthDate);
  const now = new Date();
  return (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
}

export function ageLabel(birthDate) {
  const months = ageInMonths(birthDate);
  if (months < 1) return 'Recém-nascido';
  if (months < 12) return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (rem === 0) return `${years} ${years === 1 ? 'ano' : 'anos'}`;
  return `${years}a ${rem}m`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function scheduledDate(birthDate, ageMonths) {
  const birth = new Date(birthDate);
  const date = new Date(birth);
  date.setMonth(date.getMonth() + ageMonths);
  return date.toISOString().split('T')[0];
}

export function isOverdue(birthDate, ageMonths) {
  const scheduled = scheduledDate(birthDate, ageMonths);
  return scheduled < new Date().toISOString().split('T')[0];
}

export function daysUntil(dateStr) {
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - now) / (1000 * 60 * 60 * 24));
}
