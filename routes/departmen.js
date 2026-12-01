const {Router} = require('express');
const {check} = require('express-validator');
const { validateJwt } = require('../middleware/validatejwt');
const {getDepartmentsAll } = require('../controllers/department');
const { validarCampos } = require('../middleware/validar-campos');

const router = Router();

router.get("/all",validateJwt,getDepartmentsAll);
module.exports = router;