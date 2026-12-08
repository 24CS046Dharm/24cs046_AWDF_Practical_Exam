const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const events = require('../events/appointmentEvents');

exports.book = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.body.doctorId);
    if (!doctor || !doctor.isAvailable) return res.status(400).json({ success: false, message: 'Doctor does not exist or is unavailable' });
    const clash = await Appointment.findOne({
      doctorId: doctor._id, date: req.bookingDate, timeSlot: req.body.timeSlot, status: { $ne: 'cancelled' }
    });
    if (clash) return res.status(409).json({ success: false, message: 'This doctor already has an appointment in that slot' });
    const fee = Math.round(req.body.visitType === 'video' ? doctor.consultationFee * 0.8 : doctor.consultationFee);
    const appointmentNo = `MS${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
    const appointment = await Appointment.create({
      appointmentNo, patientId: req.user.id, doctorId: doctor._id, date: req.bookingDate,
      timeSlot: req.body.timeSlot, visitType: req.body.visitType, fee
    });
    // Emit after save; listener works asynchronously and does not delay this response.
    events.emit('appointment-booked', {
      appointmentNo, doctorName: doctor.name, date: req.bookingDate.toISOString().slice(0,10), timeSlot: req.body.timeSlot
    });
    res.status(201).json({ success: true, appointment, message: 'Appointment booked successfully' });
  } catch (err) { next(err); }
};
exports.myAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .sort({ date: -1 }).populate('doctorId', 'name specialization');
    res.json({ success: true, appointments });
  } catch (err) { next(err); }
};
exports.cancel = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    if (String(appointment.patientId) !== req.user.id) return res.status(403).json({ success: false, message: 'Not the appointment owner' });
    if (appointment.status !== 'booked') return res.status(400).json({ success: false, message: 'Only booked appointments can be cancelled' });
    appointment.status = 'cancelled';
    await appointment.save();
    res.json({ success: true, appointment });
  } catch (err) { next(err); }
};
exports.updateStatus = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    const order = ['booked','checked-in','in-consultation','completed'];
    const current = order.indexOf(appointment.status);
    const requested = order.indexOf(req.body.status);
    if (requested !== current + 1) return res.status(400).json({ success: false, message: 'Status must move forward exactly one step' });
    appointment.status = req.body.status;
    await appointment.save();
    res.json({ success: true, appointment });
  } catch (err) { next(err); }
};
