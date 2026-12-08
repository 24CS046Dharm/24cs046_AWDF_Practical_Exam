import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
export default function DoctorPanel() {
  const { token } = useAuth();
  const [message, setMessage] = useState('Use the API to advance a patient's visit status.');
  const [appointments, setAppointments] = useState([]);
  useEffect(() => {
    // Doctor-specific appointment listing is intentionally not part of the required endpoint set.
    setMessage('Doctor tools are ready. Status updates use PATCH /appointments/:id/status.');
  }, []);
  return <section className="panel"><h1>Doctor Panel</h1><p>{message}</p><p>Authenticated doctor panel placeholder for visit status updates.</p></section>;
}
