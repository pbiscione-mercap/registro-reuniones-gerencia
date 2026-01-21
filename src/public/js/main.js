// JavaScript principal
document.addEventListener('DOMContentLoaded', () => {
    console.log('Aplicación cargada');
    
    // Cerrar modales al hacer click fuera
    document.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('[id^="modal-"]');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
});


