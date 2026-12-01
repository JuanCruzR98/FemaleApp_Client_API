const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const {colourExist} = require('../helpers/db_validators');
const { validarCampos } = require('../middleware/validar-campos');
const {getColoursPage, getColoursAll, getColour } = require('../controllers/colour');

const router = Router();

router.get('/',validateJwt,getColoursPage);
router.get('/all',validateJwt,getColoursAll);
router.get('/:dudi',[
    validateJwt,
    check('dudi','debe de ser un id valido').isMongoId(),
    check('dudi').custom(colourExist),
    validarCampos
],getColour)


module.exports = router;