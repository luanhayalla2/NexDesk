const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');

// All user routes require authentication
router.use(authenticate);

// Profile routes (current user)
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);

// Admin only routes for user management
router.use(authorizeRoles(['admin']));
router.get('/', userController.listUsers);
router.post('/', userController.createUser);
router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
