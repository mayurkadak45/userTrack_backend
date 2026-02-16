const {findByUsername, createUser} = require("../dao/userDao");


const getRegisterPage = async function(req,res,next){
    res.render('signup');
}




const register=async function (req,res,next) {

  const { username, password } = req.body;

  const existingUsers = await findByUsername(username);
  

  if (existingUsers.length > 0) {
    return res.status(409).json({
      message:"Username already exists",
    });
    // return res.send("Already exists");   
  }

  await createUser(username, password);

  return res.status(201).json({
    message:"User created successfully"
  });
  // return res.json({message:"created"});   
}

module.exports={
    getRegisterPage,
    register
}