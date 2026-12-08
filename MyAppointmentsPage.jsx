import { useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';
export default function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  useEffect(() => {
    let active = true;
    api.get('/appointments/my', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => { if (active) setAppointments(r.data.appointments); })
      .catch(err => {
        if (err.response?.status === 401) logout();
        if (active) setError('Unable to load your appointments. Please try again.');
      }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);
  const filtered = useMemo(() => appointments.filter(a =>
    (status === 'All' || a.status === status) && (type === 'All' || a.visitType === type)
  ), [appointments, status, type]);
  const cancel = async appointmentNo => {
    const item = appointments.find(a => a.appointmentNo === appointmentNo);
    if (!item) return;
    try {
      const { data } = await api.patch(`/appointments/${item._id}/cancel`, {}, { headers: { Authorization: `Bearer ${token}` } });
      setAppointments(old => old.map(a => a._id === item._id ? { ...a, ...data.appointment, doctorId: a.doctorId } : a));
    } catch (err) { setError(err.response?.data?.message || 'Unable to cancel appointment.'); }
  };
  if (!token) return <Navigate to="/" replace />;
  return <section className="panel"><h1>My Appointments</h1>
    <div className="filters"><label>Status<select value={status} onChange={e => setStatus(e.target.value)}>{['All','booked','checked-in','in-consultation','completed','cancelled'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Visit type<select value={type} onChange={e => setType(e.target.value)}><option>All</option><option value="in-person">in-person</option><option>video</option></select></label></div>
    {loading ? <p>Loading appointments…</p> : error ? <p className="error">{error}</p> : filtered.length === 0 ? <p>No appointments found.</p> :
      <div className="cards">{filtered.map(a => <AppointmentCard key={a._id} appointmentNo={a.appointmentNo}
        doctorName={a.doctorId?.name || 'Doctor'} date={a.date} timeSlot={a.timeSlot} visitType={a.visitType}
        status={a.status} fee={a.fee} onCancel={cancel} />)}</div>}
  </section>;
}
