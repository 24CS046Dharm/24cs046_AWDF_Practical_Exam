import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function NavBar() {
  const { token, role, logout } = useAuth();
  return <nav><Link className="brand" to="/">MediSlot</Link><div className="navlinks">
    {token && role === 'patient' && <><Link to="/book">Book</Link><Link to="/my-appointments">My Appointments</Link></>}
    {token && role === 'doctor' && <Link to="/doctor">Doctor Panel</Link>}
    {token && <button className="linkbtn" onClick={logout}>Logout</button>}
  </div></nav>;
}
