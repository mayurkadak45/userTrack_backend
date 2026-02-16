const router = require("express").Router();
const registerController = require("../controllers/registerController");


router.get('/', registerController.getRegisterPage);
router.post('/submit', registerController.register);


module.exports=router;