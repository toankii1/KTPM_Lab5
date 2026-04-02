# Sử dụng image Python bản nhẹ
FROM python:3.9-slim

# Thiết lập thư mục làm việc trong container
WORKDIR /app

# Copy file requirements và cài đặt thư viện
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy toàn bộ code vào container
COPY . .

# Mở cổng 5000
EXPOSE 5000

# Lệnh khởi chạy ứng dụng
CMD ["python", "app.py"]