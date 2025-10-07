document.addEventListener('DOMContentLoaded', () => {
    // Definición del número de WhatsApp y la información de la empresa
    const whatsappNumber = '18094920000'; // Formato internacional sin símbolos: 1 + código de área (809/829/849) + número
    const restaurantName = 'La Cocina de Ceine';

    // Seleccionamos los elementos clave del DOM
    const quantityInputs = document.querySelectorAll('.quantity');
    const totalAmountSpan = document.getElementById('total-amount');
    const checkoutButton = document.getElementById('checkout-btn');

    /**
     * Función para actualizar el resumen del pedido y el total.
     */
    function updateOrderSummary() {
        let total = 0;
        let orderDetails = '';

        quantityInputs.forEach(input => {
            const quantity = parseInt(input.value);
            // Buscamos el div padre para obtener el nombre y el precio
            const menuItem = input.closest('.menu-item');
            const price = parseFloat(menuItem.dataset.price);
            const name = menuItem.dataset.name;

            if (quantity > 0) {
                const subtotal = quantity * price;
                total += subtotal;
                // Agregamos el detalle al resumen y al futuro mensaje de WhatsApp
                orderDetails += `${quantity} x ${name} ($${price.toFixed(2)}) = $${subtotal.toFixed(2)}\n`;
            }
        });

        // Actualiza el total en la página web
        totalAmountSpan.textContent = `$${total.toFixed(2)} DOP`;
        return { total, orderDetails };
    }

    /**
     * Maneja el evento de click del botón de "Ordenar"
     */
    function handleCheckout() {
        const { total, orderDetails } = updateOrderSummary();

        if (total === 0) {
            alert('Por favor, selecciona al menos un plato para realizar tu pedido.');
            return;
        }

        // --- Creación del Mensaje de WhatsApp ---

        // Puedes personalizar este mensaje con la información del cliente si la pides
        // Por ahora, solo enviaremos la orden y pediremos la dirección al iniciar la conversación.

        let whatsappMessage = `*PEDIDO PARA LA COCINA DE CEINE*\n\n`;
        whatsappMessage += `--- DETALLES DEL PEDIDO ---\n`;
        whatsappMessage += orderDetails;
        whatsappMessage += `---------------------------\n`;
        whatsappMessage += `*TOTAL A PAGAR: $${total.toFixed(2)} DOP*\n\n`;
        whatsappMessage += `¡Hola! Me gustaría confirmar este pedido. Por favor, indíqueme el tiempo de entrega y mi *DIRECCIÓN COMPLETA*.\nGracias.`;

        // Codificar el mensaje para que funcione en el enlace de WhatsApp
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // Crear el enlace de WhatsApp
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Abrir el enlace en una nueva pestaña
        window.open(whatsappUrl, '_blank');
    }

    // --- Asignación de Eventos ---

    // 1. Monitorear cambios en las cantidades
    quantityInputs.forEach(input => {
        input.addEventListener('change', updateOrderSummary);
    });

    // 2. Asignar la función al botón de pago
    checkoutButton.addEventListener('click', handleCheckout);

    // Inicializar el resumen al cargar la página
    updateOrderSummary();
});