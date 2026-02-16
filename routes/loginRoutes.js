const router = require("express").Router();
const loginController = require("../controllers/loginController");


router.get('/', loginController.getLoginPage);
router.post('/submit', loginController.login);


module.exports=router;