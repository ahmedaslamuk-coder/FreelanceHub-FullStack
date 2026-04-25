// controllers/serviceController.js
// handles all the logic for each route

const { services, savedServices, hiredServices } = require('../data/services');

// GET /api/services - return all services, with optional filtering
const getAllServices = (req, res) => {
  try {
    let result = [...services];

    // search by title if query param passed
    if (req.query.search) {
      const search = req.query.search.toLowerCase();
      result = result.filter(s => s.title.toLowerCase().includes(search));
    }

    // filter by category
    if (req.query.category && req.query.category !== 'All') {
      result = result.filter(s => s.category === req.query.category);
    }

    // filter by max price
    if (req.query.maxPrice) {
      result = result.filter(s => s.price <= Number(req.query.maxPrice));
    }

    // filter by min rating
    if (req.query.minRating) {
      result = result.filter(s => s.rating >= Number(req.query.minRating));
    }

    // sort results
    if (req.query.sort === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (req.query.sort === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (req.query.sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    res.status(200).json({ success: true, count: result.length, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/services/:id - get one service by id
const getServiceById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const service = services.find(s => s.id === id);

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    res.status(200).json({ success: true, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// POST /api/services - add a new service (bonus)
const addService = (req, res) => {
  try {
    const { title, category, price, seller, description, deliveryTime } = req.body;

    // basic validation
    if (!title || !category || !price || !seller || !description) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields' });
    }

    const newService = {
      id: services.length + 1,
      title,
      category,
      price: Number(price),
      rating: 0,
      seller,
      description,
      deliveryTime: deliveryTime || 'TBD',
      reviews: 0,
      image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&q=80'
    };

    services.push(newService);
    res.status(201).json({ success: true, message: 'Service added!', data: newService });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// POST /api/save - save a service to dashboard
const saveService = (req, res) => {
  try {
    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'serviceId is required' });
    }

    const service = services.find(s => s.id === parseInt(serviceId));
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // check if already saved
    const alreadySaved = savedServices.find(s => s.id === service.id);
    if (alreadySaved) {
      return res.status(409).json({ success: false, message: 'Service already saved' });
    }

    savedServices.push({ ...service, savedAt: new Date().toISOString() });
    res.status(200).json({ success: true, message: 'Service saved to your dashboard!', data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// POST /api/hire - hire a service
const hireService = (req, res) => {
  try {
    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({ success: false, message: 'serviceId is required' });
    }

    const service = services.find(s => s.id === parseInt(serviceId));
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const alreadyHired = hiredServices.find(s => s.id === service.id);
    if (alreadyHired) {
      return res.status(409).json({ success: false, message: 'You already hired this service' });
    }

    hiredServices.push({ ...service, hiredAt: new Date().toISOString(), status: 'In Progress' });
    res.status(200).json({ success: true, message: `Successfully hired "${service.title}"!`, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/saved - get all saved services
const getSaved = (req, res) => {
  try {
    res.status(200).json({ success: true, count: savedServices.length, data: savedServices });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/hired - get all hired services
const getHired = (req, res) => {
  try {
    res.status(200).json({ success: true, count: hiredServices.length, data: hiredServices });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

module.exports = { getAllServices, getServiceById, addService, saveService, hireService, getSaved, getHired };
