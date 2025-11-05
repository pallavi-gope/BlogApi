const http = require("http");
const app = require('./app');
const { port, app_url } = require('./config/keys');

//create server
const server = http.createServer(app);

//listen server
server.listen(port, () => {
    console.log(`Server is running on: ${app_url}`);
});
