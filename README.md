# Backend notes

Run `npm install`, copy `.env.example` to `.env`, configure MongoDB, then run `npm run seed` and `npm start`.

To create a doctor login for testing, create a User document in the `User` collection with role `doctor`, a valid 10-digit phone, and a bcrypt hash in `password`. Example hash can be generated in Node with `require('bcrypt').hash('YourPassword', 10)`. Do not add a doctor role through the public register endpoint.

The API returns structured JSON errors. The `Appointment` collection has the requested compound indexes. Note: the read-then-create clash check is suitable for this single-process practical demonstration; multi-instance production deployments need a database-enforced atomic reservation strategy.
