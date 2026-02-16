const { findByUsername } = require("../dao/userDao");


const getLoginPage = async function(req,res,next){
    res.render('login');
}


const login= async function(req,res,next) {


  const { username, password} = req.body;
  
  const users = await findByUsername(username);

  if (users.length === 0) {
    return res.status(401).json({
      message:"Invalid Credentials"
    })
    // return res.send("Invalid creds....");   
  }

  const user = users[0];

  if (user.password === password) {
    return res.status(200).json({
      message:"Login successful",
      username:username
    })
    // return res.send(`Welcome ${username}`);   
  }

  return res.status(401).json({
      message:"Invalid Credentials"
  })
  // return res.send("Invalid creds....");    
}


module.exports={
    getLoginPage,
    login
}