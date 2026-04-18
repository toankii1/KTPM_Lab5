const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello từ Node.js trong Docker!'));
app.listen(3000, () => console.log('Server đang chạy tại cổng 3000'));