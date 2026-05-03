const express = require('express');
const registrationcontrollar = require('./registrationcontrollar');

const route = express.Router();

route.post('/register', registrationcontrollar.adduser);
route.get('/findall', registrationcontrollar.getuser);
route.delete('/deleteuser/:_id', registrationcontrollar.deleteuser);
route.put('/updateuser/:_id', registrationcontrollar.updateuser); 

module.exports = route;