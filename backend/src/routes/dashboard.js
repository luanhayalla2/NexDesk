const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

router.use(authenticate);
router.use(authorizeRoles(['admin', 'tecnico'])); // Dashboard data access

router.get('/stats', dashboardController.getStats);
router.get('/chart-data', dashboardController.getChartData);

module.exports = router;
