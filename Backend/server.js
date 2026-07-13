require('dns').setServers([
  '1.1.1.1',
  '8.8.8.8'
]);

require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');

connectDB();

const PORT = 3000;
app.listen(PORT, ()=>{
  console.log(`Server running at http://localhost:${PORT}`);
});