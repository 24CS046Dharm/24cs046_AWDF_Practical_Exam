const colours = {
  booked: 'blue', 'checked-in': 'teal', 'in-consultation': 'orange',
  completed: 'green', cancelled: 'grey'
};
export default function AppointmentCard({ appointmentNo, doctorName, date, timeSlot, visitType, status, fee, onCancel }) {
  const formatted = date ? new Date(date).toLocaleDateString('en-GB', { timeZone: 'UTC' }) : '';
  return <article className="appointment-card">
    <div className="card-top"><strong>{appointmentNo}</strong><span className={`pill ${colours[status] || 'grey'}`}>{status}</span></div>
    <h3>{doctorName}</h3><p><b>Date:</b> {formatted} &nbsp; <b>Time:</b> {timeSlot}</p>
    <p><b>Visit:</b> {visitType} {visitType === 'video' && <span className="video-tag">VIDEO</span>}</p>
    <p><b>Fee:</b> ₹{fee}</p>
    {status === 'booked' && <button className="danger" onClick={() => onCancel?.(appointmentNo)}>Cancel</button>}
  </article>;
}
