const homeRoutes = require("./homeRoutes");
const loginRoutes = require("./loginRoutes");
const registerRoutes = require("./registerRoutes")


const setupRoutes = (app) => {
    app.use('/', homeRoutes);
    app.use('/login', loginRoutes);
    app.use('/register', registerRoutes);
};


module.exports={
    setupRoutes
}