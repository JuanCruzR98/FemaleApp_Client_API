const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const { departmentExist, sectionExist, brandExist, checkSizesArray, checkColoursArray, productExists } = require('../helpers/db_validators');
const { validarCampos,validateMongoIdArr  } = require('../middleware/validar-campos');
const {  getProductLive, getProductById, getLastestProducts, gethottestProducts, getProductAll } = require('../controllers/products');

const router = Router();

router.get('/listar',getProductAll);
router.get('/lastest',validateJwt,getLastestProducts),
router.get('/hottest',validateJwt,gethottestProducts),
router.get('/live',validateJwt,getProductLive),
router.get('/:dudi',[
    validateJwt,
    check('dudi','debe de ser un id valido').isMongoId(),
    check('dudi').custom(productExists),
    validarCampos
],getProductById)



module.exports = router;