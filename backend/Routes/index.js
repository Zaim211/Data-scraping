const { Router } = require('express');
const ScrapeController = require('../Controller/ScrapeController');
const UserController = require('../Controller/UserController');

const router = Router();

router.post('/scrape', ScrapeController.submit);

router.post('/register', UserController.createUser);
router.post('/login', UserController.login);

module.exports = router;