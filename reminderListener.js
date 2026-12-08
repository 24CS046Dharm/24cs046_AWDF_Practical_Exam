const events = require('../events/appointmentEvents');
events.on('appointment-booked', async info => {
  const stamp = () => new Date().toISOString();
  try {
    console.log(`[REMINDER] start ${stamp()} ${info.appointmentNo}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(`[REMINDER] done ${stamp()} ${info.appointmentNo} | ${info.doctorName} | ${info.date} ${info.timeSlot}`);
  } catch (err) {
    console.error('[REMINDER] listener error:', err.message);
  }
});
