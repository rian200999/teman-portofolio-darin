document.addEventListener("DOMContentLoaded", async () => {
    async function loadComponent(url, targetId) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                document.getElementById(targetId).innerHTML = await response.text();
            }
        } catch (error) {
            console.error(`Gagal memuat ${url}:`, error);
        }
    }

    // Load semua section secara paralel biar cepat
    await Promise.all([
        loadComponent('sections/navbar.html', 'nav-placeholder'),
        loadComponent('sections/sidebar.html', 'sidebar-placeholder'),
        loadComponent('sections/readme.html', 'readme-placeholder'),
        loadComponent('sections/repositories.html', 'repos-placeholder'),
        loadComponent('sections/contributions.html', 'contributions-placeholder')
    ]);
});