import { useEffect, useMemo, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
const slots = ['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30'];
export default function BookAppointmentPage() {
  const { token } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: '', date: '', timeSlot: '09:00', visitType: 'in-person' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/doctors').then(r => setDoctors(r.data.doctors)).catch(() => setError('Unable to load doctors.')).finally(() => setLoading(false));
  }, []);
  const selectedDoctor = doctors.find(d => d._id === form.doctorId);
  const payableFee = selectedDoctor ? Math.round(form.visitType === 'video' ? selectedDoctor.consultationFee * .8 : selectedDoctor.consultationFee) : 0;
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setMessage(''); setError('');
    try {
      const { data } = await api.post('/appointments', form, { headers: { Authorization: `Bearer ${token}` } });
      setMessage(`Booked successfully! Appointment No: ${data.appointment.appointmentNo}`);
    } catch (err) { setError(err.response?.data?.message || 'Booking failed.'); }
  };
  return <section className="panel"><h1>Book an Appointment</h1>
    {loading ? <p>Loading doctors…</p> : <form className="booking-form" onSubmit={submit}>
      <label>Doctor<select name="doctorId" value={form.doctorId} onChange={update} required><option value="">Select doctor</option>{doctors.map(d => <option key={d._id} value={d._id} disabled={!d.isAvailable}>{d.name} – {d.specialization} (₹{d.consultationFee}) {!d.isAvailable ? '– Unavailable' : ''}</option>)}</select></label>
      <label>Date<input type="date" name="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={update} required /></label>
      <label>Time slot<select name="timeSlot" value={form.timeSlot} onChange={update}>{slots.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Visit type<select name="visitType" value={form.visitType} onChange={update}><option value="in-person">In-person</option><option value="video">Video</option></select></label>
      <h2>Payable fee: ₹{payableFee}</h2><button className="primary">Confirm appointment</button>
    </form>}
    {message && <p className="success">{message}</p>}{error && <p className="error">{error}</p>}
  </section>;
}
