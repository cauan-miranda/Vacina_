export default function ChildAvatar({ child, size = 48 }) {
  const initials = child.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  const colors = child.gender === 'F'
    ? { bg: '#FDA769', text: '#fff' }
    : { bg: '#FEC868', text: '#473C33' };

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: colors.bg,
        color: colors.text,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.35,
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      {initials.toUpperCase()}
    </div>
  );
}
