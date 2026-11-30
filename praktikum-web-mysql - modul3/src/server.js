require('dotenv').config();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Server E-Library Berhasil Dijalankan!`);
    console.log(`📱 Tautan Aplikasi: http://localhost:\${PORT}`);
    console.log(`🔒 Kunci Rahasia Sesi Terbaca: \${process.env.SESSION_SECRET ? '✓ Aktif' : '✗ Default'}`);
    console.log(`====================================================`);
});

process.on('SIGTERM', () => {
    console.log('👋 Sinyal SIGTERM diterima. Menghentikan server secara berkala...');
    server.close(() => {
        console.log('💥 Server dihentikan sepenuhnya dengan aman.');
    });
});
