
const express = require('express');
const router = express.Router();
const { getUsers,register,login } = require('../usercontroller/controller');
const {checkAdminToken } = require('../../middleware/AuthUsercheck');

router.post('/login',login);

router.post('/register',register);

router.post('/complain', complain);

router.get('/get-users',checkAdminToken, getUsers);

module.exports = router;