
const fibraImages = [
    {
        img: "images/fibra/1.png",
        titulo: "Reducciones Concéntricas de Fibra de Vidrio",
        descripcion:[
            "Fabricadas en PRFV (Fibra de Vidrio Reforzada)",
            "Alta resistencia química y mecánica",
            "Ideales para sistemas de conducción industrial."
        ]
    },
    {
        img: "images/fibra/2.png",
        titulo: "Bridas y Adaptadores de Fibra de Vidrio",
        descripcion: [
            "Fabricación bajo especificaciones del cliente",
            "Excelente resistencia a la corrosión",
            "Compatibles con sistemas FRP/GRP",
            "Aplicaciones industriales y petroquímicas"
        ]
    },
    {
        img: "images/fibra/3.png",
        titulo: "Conexiones Especiales de Fibra de Vidrio",
        descripcion: [
            "Codos, tees y reducciones fabricadas en PRFV",
            "Diseñadas para conducción de fluidos corrosivos",
            "Alta resistencia a la presión",
            "Fabricación a medida"
        ]
    },
    {
        img: "images/fibra/4.png",
        titulo: "Codos de Fibra de Vidrio para Tubería Industrial",
        descripcion: [
            "Codos de 45° y 90°",
            "Fabricación en PRFV de alta resistencia",
            "Excelente desempeño en ambientes corrosivos",
            "Larga vida útil con bajo mantenimiento"
        ]
    },
    {
        img: "images/fibra/5.png",
        titulo: "Accesorios de Fibra de Vidrio para Sistemas Industriales",
        descripcion: [
            "Fabricación de piezas especiales en PRFV",
            "Componentes para redes de proceso",
            "Alta resistencia a agentes químicos",
            "Soluciones personalizadas para la industria"
        ]
    }
];

function renderFibraGallery() {
    const container = document.getElementById('fibraGallery');
    if (!container) return;

    container.innerHTML = fibraImages.map((item, index) => `
        <div class="col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay="${(index % 6) * 100}">
            <div class="fibra-item" onclick="openFibraModal('${item.img}', '${item.titulo}', '${item.descripcion}')">
                <img src="${item.img}" alt="${item.titulo}" loading="lazy"
                     onerror="this.src='https://via.placeholder.com/400x300?text=Imagen+no+disponible'">
                <div class="fibra-overlay">
                    <h5>${item.titulo}</h5>
                    <p>${item.descripcion}</p>
                </div>
                <div class="fibra-zoom">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
        </div>
    `).join('');
}

function openFibraModal(src, title, description) {
    const modalHTML = `
        <div class="modal fade" id="fibraModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-xl">
                <div class="modal-content bg-transparent border-0">
                    <div class="modal-body p-0">
                        <button class="modal-close-fibra" data-bs-dismiss="modal">
                            <i class="fas fa-times"></i>
                        </button>
                        <img id="fibraModalImage" src="${src}" alt="${title}" class="img-fluid">
                        <div id="fibraModalCaption">
                            <strong>${title}</strong><br>
                            <span style="font-size:0.9rem; opacity:0.8;">${description}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const existingModal = document.getElementById('fibraModal');
    if (existingModal) existingModal.remove();

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = new bootstrap.Modal(document.getElementById('fibraModal'));
    modal.show();

    document.getElementById('fibraModal').addEventListener('hidden.bs.modal', function() {
        this.remove();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true });
    renderFibraGallery();
});

window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        if (window.scrollY > 100) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }
});