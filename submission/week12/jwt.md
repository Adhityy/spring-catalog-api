# Jawaban Praktik JWT — Week 12

## Question 1: Mengapa JWT lebih baik daripada session-based authentication?

Menurut yang saya pahami, JWT membuat server tidak perlu menyimpan data sesi setiap pengguna. Setelah login, server memberi token dan browser mengirim token itu setiap kali mengakses API. Ini praktis kalau aplikasi berjalan di beberapa server. Tapi JWT tidak selalu lebih baik: kalau token dicuri, orang lain bisa memakainya sampai token kedaluwarsa.

## Question 2: Mengapa secret key harus disimpan di environment variable, bukan di application.properties?

Kalau secret ditulis langsung di `application.properties`, file itu bisa ikut ter-commit ke GitHub dan dilihat orang lain. Dengan environment variable, secret disimpan terpisah dari kode. Tiap komputer atau server juga bisa memakai secret masing-masing. Secret tetap tidak boleh dibagikan atau dimasukkan ke repository.

## Question 3: Mengapa JwtAuthenticationFilter harus berjalan sebelum UsernamePasswordAuthenticationFilter?

`JwtAuthenticationFilter` perlu membaca header `Authorization` dan memeriksa token lebih dulu. Kalau tokennya benar, filter mengisi `SecurityContext` dengan nama pengguna. Setelah itu Spring Security bisa mengecek apakah pengguna boleh mengakses endpoint yang diminta.

## Question 4: Mengapa endpoint `/api/auth/**` harus public, sedangkan `/api/products/**` harus authenticated?

Endpoint login harus bisa diakses tanpa token, karena pengguna belum punya token sebelum login. Sebaliknya, endpoint produk dibatasi supaya hanya pengguna yang sudah login dan membawa token valid yang bisa melihat atau mengubah data produk.

## Question 5: Mengapa token yang sudah dikirim dari browser masih valid setelah logout di frontend?

Di praktik ini, tombol logout hanya menghapus token dari `localStorage` browser. Backend tidak diberi tahu bahwa token itu dihapus, dan tidak menyimpan daftar token aktif. Jadi, salinan token yang sudah terlanjur didapat masih bisa dipakai sampai masa berlakunya habis. Untuk mencabut token lebih awal, aplikasi perlu mekanisme tambahan di server.
