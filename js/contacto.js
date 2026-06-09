const NUMERO_WHATSAPP = "5219933959392";

const locations = {
    office: {
        lat: 17.9869,
        lng: -92.9304,
        name: "Oficinas - Tuberías y Conexiones Oil & Gas",
        address: "Periférico Carlos Pellicer Cámara No. 619, Col. Miguel Hidalgo, Villahermosa, Tabasco",
        mapsUrl: "https://maps.google.com/?q=Periférico+Carlos+Pellicer+Cámara+619+Villahermosa"
    },
    workshop: {
        lat: 17.9814,
        lng: -92.9257,
        name: "Taller - Tuberías y Conexiones Oil & Gas",
        address: "Andrés Quintana Roo Lote 39-B MZ 39, Nuevo Invitab, Villahermosa, Tabasco. C.P. 86126",
        mapsUrl: "https://maps.google.com/?q=Andrés+Quintana+Roo+39+Nuevo+Invitab+Villahermosa"
    }
};

let currentMap = null;
let currentMarker = null;
let currentLocation = 'office';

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
    const location = locations[currentLocation];
    
    if (currentMap) {
        currentMap.remove();
    }
    
    currentMap = L.map('map').setView([location.lat, location.lng], 16);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> & CartoDB',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(currentMap);
    
    const markerIcon = L.divIcon({
        html: `<i class="fas fa-map-marker-alt" style="font-size: 40px; color: #ff5203; text-shadow: 0 2px 5px rgba(0,0,0,0.2);"></i>`,
        iconSize: [40, 40],
        className: 'custom-marker'
    });
    
    currentMarker = L.marker([location.lat, location.lng], { icon: markerIcon }).addTo(currentMap);
    currentMarker.bindPopup(`
        <strong>${location.name}</strong><br>
        ${location.address}
    `).openPopup();
}

function switchLocation(locationKey) {
    currentLocation = locationKey;
    const location = locations[locationKey];

    const addressElement = document.getElementById('locationAddress');
    if (addressElement) {
        addressElement.textContent = location.address;
    }
    
    const directionLink = document.getElementById('mapsDirectionLink');
    if (directionLink) {
        directionLink.href = location.mapsUrl;
    }
    
    if (currentMap) {
        currentMap.setView([location.lat, location.lng], 16);
        if (currentMarker) {
            currentMarker.setLatLng([location.lat, location.lng]);
            currentMarker.bindPopup(`
                <strong>${location.name}</strong><br>
                ${location.address}
            `).openPopup();
        }
    }
   
    const btns = document.querySelectorAll('[data-location]');
    btns.forEach(btn => {
        if (btn.getAttribute('data-location') === locationKey) {
            btn.classList.add('active-location');
        } else {
            btn.classList.remove('active-location');
        }
    });
}

function initLocationButtons() {
    const mapBtns = document.querySelectorAll('.map-wrapper [data-location]');
    mapBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const location = btn.getAttribute('data-location');
            if (location && locations[location]) {
                switchLocation(location);
            }
        });
    });
    
    const cardBtns = document.querySelectorAll('.info-card .btn-maps');
    cardBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const location = btn.getAttribute('data-location');
            if (location && locations[location]) {
                switchLocation(location);
                
                const mapSection = document.querySelector('.map-wrapper');
                if (mapSection) {
                    mapSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true });
    
    if (document.getElementById('map')) {
        initMap();
        initLocationButtons();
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