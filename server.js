require("dotenv").config();
const express=require("express");
const cors=require("cors");

const { dbConfiguration } = require("./util/dbconfig");
const { setupRoutes } = require("./routes/indexRoutes");


const app=express();


const corsOptions = {
  origin: '*', 
  methods: ['GET', 'POST'], 
  allowedHeaders: ['Content-Type', 'Authorization'], 
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));


app.set('view engine', 'ejs');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

setupRoutes(app);






dbConfiguration();


const port=process.env.SERVER_PORT || 5000;
app.listen(`${port}`,"127.0.0.1", ()=>{
    console.log(`Server is listening on the port: ${port}`);
});