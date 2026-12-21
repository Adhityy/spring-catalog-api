# Docker Setup untuk Learning - Spring Catalog API

### Step 1: Build JAR
```bash
mvn clean package -DskipTests
```

### Step 2: Build Docker Image
```bash
docker build -t spring-catalog-api:latest .
```

### Step 3: Run Container
```bash
docker run -p 8081:8081 spring-catalog-api:latest
```

 **Done!** Aplikasi siap di `http://localhost:8081`


## 🧪 Test Aplikasi

```bash
jalankan front end live server http://127.0.0.1:5500/frontend/login.html
pastikan tetap berhasil terhubung dengan backend yang berjalan diatas docker container

# Test API endpoint
curl http://localhost:8081/api/products

akan muncul error 401 (karna perlu login) sebagai berikut:

Whitelabel Error Page
This application has no explicit mapping for /error, so you are seeing this as a fallback.
There was an unexpected error (type=Unauthorized, status=401).
```
---

## ⏹️ Stop Container

```bash
docker stop <container_id>

# Atau lihat container mana yang running
docker ps
```

---


## Ringkasan

| Langkah | Command |
|---------|---------|
| Build | `mvn clean package -DskipTests` |
| Build Image | `docker build -t spring-catalog-api:latest .` |
| Run | `docker run -p 8081:8081 spring-catalog-api:latest` |



