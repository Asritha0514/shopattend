const PunchButton = ({ slot, onPunch, disabled }) => {
  let label = '';
  let colorClass = '';

  switch (slot) {
    case 1:
      label = 'Morning Check-in';
      colorClass = 'btn-success';
      break;
    case 2:
      label = 'Afternoon Check-out';
      colorClass = 'btn-warning';
      break;
    case 3:
      label = 'Afternoon Check-in';
      colorClass = 'btn-primary';
      break;
    case 4:
      label = 'Night Check-out';
      colorClass = 'btn-danger';
      break;
    default:
      label = 'Day Complete ✓';
      colorClass = 'btn-secondary';
      disabled = true;
  }

  return (
    <button 
      className={`btn ${colorClass}`} 
      style={{ width: '100%', padding: '1rem', fontSize: '1.2rem', margin: '1rem 0' }}
      onClick={() => onPunch(slot)}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default PunchButton;
