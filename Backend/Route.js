const express = require('express');
const userControllers = require('./Controllar');

const route = express.Router();

route.post('/register', userControllers.adduser);
route.get('/findall', userControllers.getuser);
route.delete('/deleteuser/:_id', userControllers.deleteuser);
route.put('/updateuser/:_id', userControllers.updateuser); // ✅ Added PUT route

module.exports = route;