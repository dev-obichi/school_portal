const http = require('http');
require('./src/config/database');
const app = require('./app/app');

const PORT = process.env.PORT || 2026;
//server
const server = http.createServer(app);
server.listen(PORT, console.log(`Server is running on port ${PORT}`));

    
