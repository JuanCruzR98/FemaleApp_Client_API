const {Router} = require('express');
const {check} = require('express-validator')
const router = Router();
const { newUser, createSession, renewUser } = require('../controllers/auth');
const { validarCampos } = require('../middleware/validar-campos');
const { validateJwt } = require('../middleware/validatejwt');


router.get('/create',createSession);
router.get('/renew',[
    validateJwt,
    check('sessionId','debe der valido').isUUID(),
    validarCampos,
],renewUser);


module.exports = router;