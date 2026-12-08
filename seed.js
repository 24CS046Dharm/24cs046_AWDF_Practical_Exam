require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Doctor.countDocuments();
    if (!count) await Doctor.insertMany([
      { name: 'Dr. Asha Mehta', specialization: 'Cardiology', consultationFee: 800, isAvailable: true },
      { name: 'Dr. Rohan Shah', specialization: 'Dermatology', consultationFee: 500, isAvailable: true },
      { name: 'Dr. Neha Patel', specialization: 'Neurology', consultationFee: 1000, isAvailable: false }
    ]);
    console.log('Doctor seed complete');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
