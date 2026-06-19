export default function StatusBadge({ status, size = 'sm' }) {
  const map = {
    done: { label: 'Aplicada', bg: '#ABC270', color: '#fff' },
    overdue: { label: 'Atrasada', bg: '#FDA769', color: '#fff' },
    upcoming: { label: 'Prevista', bg: '#FEC868', color: '#473C33' },
    ok: { label: 'Em dia', bg: '#ABC270', color: '#fff' },
    alert: { label: 'Atenção', bg: '#FDA769', color: '#fff' },
    complete: { label: 'Completo', bg: '#ABC270', color: '#fff' },
  };

  const { label, bg, color } = map[status] || map.upcoming;
  const pad = size === 'lg' ? '6px 14px' : '3px 10px';
  const fs = size === 'lg' ? '13px' : '11px';

  return (
    <span
      style={{
        background: bg,
        color,
        borderRadius: '20px',
        padding: pad,
        fontSize: fs,
        fontWeight: 700,
        letterSpacing: '0.3px',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}
