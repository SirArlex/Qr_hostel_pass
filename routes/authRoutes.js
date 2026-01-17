const { Router } = require('express');
const authController = require('../controllers/authController');
const { requireAuth, checkUser } = require('../middleware/authMiddleware');

const router = Router();
router.get('/login', authController.login_get);
router.post('/login', authController.login_post);
router.get('/logout', authController.logout_get);


//router.post('/generateQr',requireAuth, authController.generateQr_post);
router.get('/generateQr', requireAuth, authController.generateQr_get);
router.get('/scanner', requireAuth, authController.scanner_get);
router.post('/scan',  authController.scan_post);
router.get('/scan',  authController.scan_get);

//creates an admin
router.get('/signup', requireAuth, authController.signup_get);
router.post('/signup', requireAuth, authController.signup_post);





module.exports = router;