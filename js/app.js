// script.js
// IMPORTANTE: Incluir la extensión ".js" al final de la ruta del archivo
import { Evento } from './Evento.js';

document.addEventListener('DOMContentLoaded', () => {

    // Instanciamos los objetos usando la clase importada
    const listaDeEventos = [
        new Evento("Conferencia de Interfaces Web", 150, "2026-08-12", "Auditorio Central Zegel", 45.00),
        new Evento("Workshop Frontend Avanzado", 40, "2026-09-05", "Laboratorio de Innovación 3B", 80.00),
        new Evento("Networking de Desarrolladores", 200, "2026-10-20", "Centro de Convenciones Municipal", 0.00)
    ];

    const contenedorLista = document.getElementById('lista-eventos');

    const nuevoEvento = {
        nombre: "Networking de Desarrolladores",
        cantidadInvitados: 200,
        fecha: "2026-10-20",
        lugar: "Centro de Convenciones",
        precio: 0.00
    };

    // 3. Utilizamos el método .push() para insertar el objeto al final del arreglo
    listaDeEventos.push(nuevoEvento);

    listaDeEventos.forEach(evento => {
        const itemLi = document.createElement('li');
        itemLi.className = 'tarjeta-evento';

        itemLi.innerHTML = `
            <h3>${evento.nombre}</h3>
            <p><span class="etiqueta">Fecha:</span> ${evento.fecha}</p>
            <p><span class="etiqueta">Lugar:</span> ${evento.lugar}</p>
            <p><span class="etiqueta">Invitados:</span> ${evento.cantidadInvitados} personas</p>
            <p><span class="etiqueta">Precio de Entrada:</span> ${evento.precio === 0 ? 'Gratuito' : 'S/ ' + evento.precio.toFixed(2)}</p>
        `;

        contenedorLista.appendChild(itemLi);
    });
});