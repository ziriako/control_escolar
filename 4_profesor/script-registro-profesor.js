document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroProfesorForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validación básica
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#dc3545';
            }
        });
        
        if (isValid) {
            // Aquí iría la lógica para enviar los datos al servidor
            alert('Profesor registrado exitosamente');
            form.reset();
        } else {
            alert('Por favor, complete todos los campos requeridos');
        }
    });
    
    // Limpiar estilos de validación al escribir
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = this.checkValidity() ? '#28a745' : '#dc3545';
        });
    });
});