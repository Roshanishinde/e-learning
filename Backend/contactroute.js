const express = require('express');
const { addUser, getUser, deleteUser } = require('./contactcontrollar');

const router = express.Router();

// Routes
router.post('/findcontact', addUser);      // Create new contact
router.get('/findcontact', getUser);       // Get all contacts
router.delete('/findcontact/:id', deleteUser); // Delete by ID

module.exports = router;
