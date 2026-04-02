from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return "<h1>Hoàn thành Bài 9!</h1><p>Ứng dụng Python Flask của bạn đang chạy mượt mà bằng Docker Compose.</p>"

if __name__ == '__main__':
    # host='0.0.0.0' rất quan trọng trong Docker để cho phép truy cập từ bên ngoài container
    app.run(host='0.0.0.0', port=5000)