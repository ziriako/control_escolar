document.addEventListener('DOMContentLoaded', function() {
    // Hacer el menú responsive para dispositivos móviles
    const dropdownItems = document.querySelectorAll('.menu-item.dropdown');
    
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const submenu = this.querySelector('.submenu');
                
                // Cerrar otros submenús abiertos
                document.querySelectorAll('.submenu').forEach(otherSubmenu => {
                    if (otherSubmenu !== submenu) {
                        otherSubmenu.style.display = 'none';
                    }
                });
                
                // Alternar el submenú actual
                submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
            }
        });
    });

    // Cerrar menús al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.menu-item.dropdown')) {
                document.querySelectorAll('.submenu').forEach(submenu => {
                    submenu.style.display = 'none';
                });
            }
        }
    });

    // Prevenir el cierre al hacer clic dentro del submenú
    document.querySelectorAll('.submenu').forEach(submenu => {
        submenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
});