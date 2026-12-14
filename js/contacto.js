const NUMERO_WHATSAPP = "5219933959392";

const officeLocation = {
    lat: 17.985595211640703,
    lng: -92.96882691688673,
    name: "Oficinas - Tuberías y Conexiones Oil & Gas",
    address: "Frente a PYLSA, Perif. Carlos Pellicer Cámara 681-int 1, Miguel Hidalgo 2a Secc, 86127 Villahermosa, Tab.",
    mapsUrl: "https://maps.app.goo.gl/hwqbXNhfCMgJuw8NA"
};

let currentMap = null;
let currentMarker = null;

function enviarWhatsApp(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const empresa = document.getElementById('empresa')?.value.trim() || 'No especificada';
    const mensaje = document.getElementById('mensaje')?.value.trim() || '';
    
    if (!nombre || !email || !telefono || !asunto) {
        mostrarMensaje('❌ Por favor complete todos los campos requeridos.', 'danger');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarMensaje('❌ Por favor ingrese un correo electrónico válido.', 'danger');
        return;
    }
    
    const submitBtn = document.getElementById('submitBtn');
    const textoOriginal = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Abriendo WhatsApp...';
    
    let mensajeWhatsApp = `*NUEVO CONTACTO DESDE LA WEB*
    
📋 *DATOS DEL CLIENTE*
├ *Nombre:* ${nombre}
├ *Empresa:* ${empresa}
├ *Email:* ${email}
├ *Teléfono:* ${telefono}
└ *Asunto:* ${asunto}`;
    
    if (mensaje) {
        mensajeWhatsApp += `\n\n📝 *MENSAJE:*\n${mensaje}`;
    }
    
    const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${NUMERO_WHATSAPP}&text=${mensajeCodificado}`;
    
    window.open(urlWhatsApp, '_blank');
    mostrarMensaje('✅ WhatsApp se ha abierto. Envíanos tu mensaje y te responderemos pronto.', 'success');
    document.getElementById('contactForm').reset();
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = textoOriginal;
}

function mostrarMensaje(mensaje, tipo) {
    const formMessage = document.getElementById('formMessage');
    formMessage.className = `alert alert-${tipo} d-block`;
    formMessage.innerHTML = mensaje;
    
    setTimeout(() => {
        formMessage.classList.add('d-none');
    }, 5000);
}

function initMap() {
    if (currentMap) {
        currentMap.remove();
    }

    const addressElement = document.getElementById('locationAddress');
    if (addressElement) {
        addressElement.textContent = officeLocation.address;
    }

    const directionLink = document.getElementById('mapsDirectionLink');
    if (directionLink) {
        directionLink.href = officeLocation.mapsUrl;
    }
    
    currentMap = L.map('map').setView([officeLocation.lat, officeLocation.lng], 16);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> & CartoDB',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(currentMap);
    
    const markerIcon = L.divIcon({
        html: `<i class="fas fa-map-marker-alt" style="font-size: 40px; color: #ff5203; text-shadow: 0 2px 5px rgba(0,0,0,0.2);"></i>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
        className: 'custom-marker'
    });
    
    currentMarker = L.marker([officeLocation.lat, officeLocation.lng], { icon: markerIcon }).addTo(currentMap);
    currentMarker.bindPopup(`
        <strong>${officeLocation.name}</strong><br>
        ${officeLocation.address}
    `).openPopup();
}

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true });
    
    if (document.getElementById('map')) {
        initMap();
    }
    
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', enviarWhatsApp);
    }
});

window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        if (window.scrollY > 100) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }
});
