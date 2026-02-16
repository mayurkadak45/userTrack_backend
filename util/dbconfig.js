const mysql=require("mysql2/promise");

let connection;

const dbConfiguration=async function() {
  try {

    connection = await mysql.createConnection({
      host: `${process.env.SQLHOST}`,
      user: `${process.env.SQLUSERNAME}`,
      password: `${process.env.SQLPASSWORD}`,
      database: `${process.env.SQLDATABASE}`
      // host: "localhost",
      // user: "root",
      // password: "Gcoea@22@26",
      // database: "userNode"
    });
    console.log("Database Connected Successfully");
    } catch (err) {
    console.error("Database Connection Failed");
    console.error(err.message);
    process.exit(1); 
    }
}

const getConnection=function(){
    return connection;
}


module.exports={
    dbConfiguration,
    getConnection
}