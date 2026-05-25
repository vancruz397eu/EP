// Transición suave entre las secciones corporativas al hacer clic en el menú
document.querySelectorAll('nav a').forEach(enlace => {
    enlace.addEventListener('click', function(evento) {
        // Evita el salto brusco predeterminado del navegador
        evento.preventDefault();
        
        // Obtiene el ID de la sección correspondiente (#servicios, #productos, etc.)
        const seccionObjetivo = this.getAttribute('href');
        
        // Realiza el desplazamiento con una animación fluida
        document.querySelector(seccionObjetivo).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
