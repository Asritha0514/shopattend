const SummaryCard = ({ title, value, color }) => {
  return (
    <div className="card" style={{ borderTop: `4px solid var(--${color || 'primary'})` }}>
      <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{title}</h3>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--bg-dark)' }}>{value}</div>
    </div>
  );
};

export default SummaryCard;
