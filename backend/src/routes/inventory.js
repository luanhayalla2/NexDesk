const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

router.use(authenticate);

// List inventory (admin and tech can view all)
router.get('/', authorizeRoles(['admin', 'tecnico']), inventoryController.listEquipment);
router.get('/:id', authorizeRoles(['admin', 'tecnico']), inventoryController.getEquipment);

// Admin only routes for modification
router.post('/', authorizeRoles(['admin']), inventoryController.createEquipment);
router.put('/:id', authorizeRoles(['admin']), inventoryController.updateEquipment);
router.delete('/:id', authorizeRoles(['admin']), inventoryController.deleteEquipment);

module.exports = router;
