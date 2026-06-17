const router=require('express').Router();
const c=require('../controllers/authController');
const auth=require('../middleware/authMiddleware');

router.post('/register',c.register);
router.post('/login',c.login);
router.post('/logout',c.logout);
router.get('/profile',auth,c.profile);

module.exports=router;