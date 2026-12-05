export default function EventCard({ event, onRegister }) {
  const full = event.available_slots === 0;
  const past = Boolean(event.is_past);
  const unavailable = full || past;

  let label = 'Register';
  if (past) label = 'Event ended';
  else if (full) label = 'Full';

  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p className="muted">{event.description}</p>
      <p><strong>Date:</strong> {event.event_date}</p>
      <p>
        <strong>Available slots:</strong>{' '}
        <span className={full ? 'text-danger' : 'text-ok'}>
          {event.available_slots} / {event.max_attendees}
        </span>
      </p>
      <button className="btn" disabled={unavailable} onClick={() => onRegister(event)}>
        {label}
      </button>
    </div>
  );
}