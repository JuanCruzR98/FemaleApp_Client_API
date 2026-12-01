const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const {sizeExist} = require('../helpers/db_validators');
const { validarCampos } = require('../middleware/validar-campos');
const {} = require('../controllers/sizes');

const router = Router();

router.get('/');



module.exports = router;