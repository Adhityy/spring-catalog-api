# Jawaban Praktik JWT — Week 12

## Question 1: Mengapa JWT lebih baik daripada session-based authentication?

JWT dapat membuat autentikasi API bersifat stateless: server memverifikasi signature dan masa berlaku token tanpa menyimpan session login untuk setiap pengguna. Ini memudahkan beberapa instance backend melayani request secara konsisten tanpa berbagi penyimpanan session. JWT bukan selalu lebih baik untuk semua aplikasi; token harus dijaga, memiliki masa berlaku yang sesuai, dan pencabutannya lebih sulit daripada session server-side.

## Question 2: Mengapa secret key harus disimpan di environment variable, bukan di application.properties?

`application.properties` biasanya masuk version control atau ikut tersebar bersama konfigurasi aplikasi, sedangkan secret harus tetap rahasia. Environment variable memungkinkan nilai berbeda untuk tiap lingkungan dan dikelola di luar source code. Dengan demikian secret tidak ikut terunggah ke repository. Environment variable tetap perlu dilindungi dan di production sebaiknya dikelola melalui secret manager.

## Question 3: Mengapa JwtAuthenticationFilter harus berjalan sebelum UsernamePasswordAuthenticationFilter?

Filter JWT harus membaca dan memvalidasi Bearer token lebih awal, lalu mengisi `SecurityContext` dengan identitas pengguna sebelum Spring Security menjalankan pemrosesan autentikasi berikutnya. Dengan `addFilterBefore`, request yang membawa token valid sudah terautentikasi saat aturan otorisasi endpoint diperiksa.

## Question 4: Mengapa endpoint `/api/auth/**` harus public, sedangkan `/api/products/**` harus authenticated?

Pengguna belum memiliki token ketika perlu mengirim kredensial ke endpoint autentikasi, sehingga `/api/auth/**` harus dapat diakses tanpa login. Endpoint produk berisi data dan operasi yang hanya boleh dipakai setelah identitas pengguna diverifikasi; karena itu `/api/products/**` mewajibkan autentikasi. Token tidak diperlukan untuk menerima kredensial login, tetapi wajib untuk mengakses API katalog.

## Question 5: Mengapa token yang sudah dikirim dari browser masih valid setelah logout di frontend?

Pada praktik ini backend bersifat stateless dan tidak menyimpan daftar session atau token yang telah dicabut. Logout frontend hanya menghapus token dari `localStorage`; salinan token yang sudah dikirim atau disimpan pihak lain tetap memiliki signature yang valid sampai kedaluwarsa. Pencabutan segera memerlukan mekanisme tambahan di server, misalnya denylist/revocation store, atau desain token dan sesi yang berbeda.
