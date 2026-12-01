const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const { validarCampos } = require('../middleware/validar-campos');
const { getBrandsAll} = require('../controllers/brands');

const router = Router();

router.get('/all',validateJwt,getBrandsAll);



module.exports = router;