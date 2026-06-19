document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true });
    
    const btnEnviarCV = document.querySelector('.postulacion-card .btn-primary-custom');
    if (btnEnviarCV) {
        btnEnviarCV.addEventListener('click', function(e) {
            this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Abriendo correo...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-envelope me-2"></i> Enviar CV';
            }, 3000);
        });
    }
    
    console.log('Página de Oferta Laboral cargada correctamente');
});