const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const { departmentExist, sectionExist } = require('../helpers/db_validators');
const { validarCampos } = require('../middleware/validar-campos');
const { getSections, getSection, getSectionByDepartment } = require('../controllers/sections');

const router = Router();

router.get('/',validateJwt,getSections);
router.get('/:dudi',[
    validateJwt,
    check('dudi','debe de ser un id valido').isMongoId(),
    check('dudi').custom(sectionExist),
    validarCampos
],getSection)
router.get('/bydepartment/:dudi',[
    validateJwt,
    check('dudi','debe de ser un id valido').isMongoId(),
    check('dudi').custom(departmentExist),
    validarCampos
],getSectionByDepartment)


module.exports = router;