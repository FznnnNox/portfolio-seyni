    // Saat halaman selesai dimuat, tambahkan kelas page-loaded untuk fade in
    document.addEventListener("DOMContentLoaded", function () {
        document.body.classList.add("page-loaded");
    });

    // Tambahkan event ke semua link internal
    document.querySelectorAll("a[href]").forEach(link => {
        const url = new URL(link.href);
        // Hanya untuk link internal (bukan # dan bukan download/file)
        if (url.origin === location.origin && !link.hasAttribute('download') && !link.href.includes('#')) {
            link.addEventListener("click", function (e) {
                e.preventDefault(); // Mencegah navigasi langsung
                document.body.classList.remove("page-loaded"); // Mulai fade out
                document.body.classList.add("page-transition");
                setTimeout(() => {
                    window.location.href = link.href; // Navigasi setelah animasi
                }, 300); // delay 300ms
            });
        }
    });
