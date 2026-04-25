// routes/serviceRoutes.js
// all routes for the services API

const express = require('express');
const router = express.Router();

const {
  getAllServices,
  getServiceById,
  addService,
  saveService,
  hireService,
  getSaved,
  getHired
} = require('../controllers/serviceController');

// service routes
router.get('/services', getAllServices);
router.get('/services/:id', getServiceById);
router.post('/services', addService);   // bonus endpoint

// user action routes
router.post('/save', saveService);
router.post('/hire', hireService);
router.get('/saved', getSaved);
router.get('/hired', getHired);

module.exports = router;
