const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// Cấu hình DB (host chính là tên service mysql_db trong file docker-compose)
const dbConfig = {
  host: 'mysql_db', 
  user: 'root',
  password: 'rootpassword',
  database: 'testdb'
};

let connection;

// Hàm kết nối có tự động thử lại nếu MySQL chưa sẵn sàng
function connectWithRetry() {
  connection = mysql.createConnection(dbConfig);
  connection.connect((err) => {
    if (err) {
      console.log('⏳ MySQL chưa khởi động xong, thử lại sau 3 giây...', err.message);
      setTimeout(connectWithRetry, 3000);
    } else {
      console.log('✅ Node.js đã kết nối thành công với MySQL!');
    }
  });
  
  connection.on('error', (err) => {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') connectWithRetry();
    else throw err;
  });
}

connectWithRetry();

app.get('/', (req, res) => {
  res.send('<h1>Hoàn thành Bài 8!</h1><p>Container Node.js đã kết nối thành công với container MySQL qua Docker Compose.</p>');
});

app.listen(port, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${port}`);
});