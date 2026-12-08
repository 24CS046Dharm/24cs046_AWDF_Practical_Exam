const router = require('express').Router();
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const controller = require('../controllers/doctorController');
router.get('/', controller.listDoctors);
router.patch('/:id', authGuard, authorize('doctor'), controller.toggleAvailability);
module.exports = router;
