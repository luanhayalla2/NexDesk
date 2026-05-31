// backend/src/routes/tickets.js
const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authorizeRoles } = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/upload');

// All routes require authentication
router.use(authenticate);

// Create ticket (any authenticated user)
router.post('/', ticketController.createTicket);

// List tickets (filter by role)
router.get('/', authorizeRoles(['admin', 'tech']), ticketController.listTickets);

// Get ticket by id (owner, tech, admin)
router.get('/:id', ticketController.getTicket);

// Update ticket (owner can edit description; tech/admin can change status, priority, SLA)
router.put('/:id', ticketController.updateTicket);

// Delete ticket (admin only)
router.delete('/:id', authorizeRoles(['admin']), ticketController.deleteTicket);

// Upload attachment to ticket
router.post('/:id/attachments', upload.single('file'), ticketController.uploadAttachment);

module.exports = router;
