const heroSlides = [
    {
        image: "images/favicon2.png",
        title:"",
        subtitle:"",
        description:"",
    },
    {
        image: "images/gas/11.png",
        title: "Oil & Gas Services",
        subtitle: "Especialistas en Alta Presión, Fluidos, Gas y Vapor",
        description: "Fabricación, maquinado, soldadura, mantenimiento y soluciones industriales para el sector energético."
    },
    {
        image: "images/gas/1.png",
        title: "Fabricación Industrial Especializada",
        subtitle: "Maquinado, Soldadura y Conexiones",
        description: "Soluciones integrales para los sectores petrolero, industrial y energético."
    },
    {
        image: "images/gas/2.png",
        title: "Sistemas Contra Incendio",
        subtitle: "Seguridad Operativa",
        description: "Fabricación y mantenimiento de equipos para protección industrial."
    },
    {
        image: "images/gas/3.png",
        title: "Coberturas",
        subtitle: "Experiencia Comprobada",
        description: "Participación en proyectos industriales de alta complejidad."
    },
    {
        image: "images/gas/4.png",
        title: "Maquinado de Precisión",
        subtitle: "Alta Ingeniería",
        description: "Fabricación y recuperación de componentes críticos para la industria."
    },
    {
        image: "images/gas/5.png",
        title: "Equipos Industriales",
        subtitle: "Calidad Certificada",
        description: "Procesos bajo estándares de calidad para aplicaciones de alta exigencia."
    },
    {
        image: "images/gas/6.png",
        title: "Fabricación y Montaje",
        subtitle: "Soluciones Integrales",
        description: "Diseño, fabricación y puesta en operación de sistemas industriales."
    },
    {
        image: "images/gas/7.png",
        title: "Industria Naval",
        subtitle: "Mantenimiento Especializado",
        description: "Servicios para embarcaciones e infraestructura marítima."
    },
    {
        image: "images/gas/8.png",
        title: "Proyectos de Alto Desempeño",
        subtitle: "Compromiso y Calidad",
        description: "Más de 15 años respaldando operaciones industriales estratégicas."
    },
    {
        image: "images/gas/9.png",
        title: "Maquinado de Precisión",
        subtitle: "Fabricación Industrial Especializada",
        description: "Procesos de torneado, roscado y mecanizado para componentes de alta exigencia."
    },
    {
        image: "images/gas/10.png",
        title: "Fabricación Metálica",
        subtitle: "Soluciones a la Medida",
        description: "Diseño y fabricación de estructuras, equipos y componentes industriales."
    },
    {
        image: "images/gas/12.png",
        title: "Servicios en Campo",
        subtitle: "Cobertura Nacional",
        description: "Personal capacitado para supervisión, instalación y mantenimiento industrial."
    },
    {
        image: "images/gas/13.png",
        title: "Operaciones Industriales",
        subtitle: "Seguridad y Calidad",
        description: "Experiencia comprobada en proyectos industriales y energéticos."
    },
    {
        image:"images/logo2.png",
        title:"",
        subtitle:"",
        description:"",
    }
];

const services = [
    { img: "images/gas/oilgas.jpeg", title: "FLUIDOS, GAS Y VAPOR", text: "Especialistas en alta presión.", pdf: "pdf/docs/catalago.pdf" },
    { img: "images/gas/1.jpeg", title: "FABRICACIONES", text: "Suministros según normas vigentes.", pdf: "pdf/docs/catalogo_fabricacion.pdf" },
    { img: "images/productos/9.jpeg", title: "PRODUCTOS", text: "Entregas extremadamente verificadas.", pdf: "pdf/docs/catalogo_producto.pdf" }
];

const clients = [
    "images/clientes/c1.jpg", "images/clientes/c2.jpg", "images/clientes/c3.jpg",
    "images/clientes/c4.jpg", "images/clientes/c7.jpg", "images/clientes/c8.jpg"
];


AOS.init({ duration: 800, once: true });

function renderHero() {
    const swiperWrapper = document.getElementById('dynamicSlides');
    if (!swiperWrapper) return;
    
    swiperWrapper.innerHTML = heroSlides.map(slide => `
        <div class="swiper-slide" style="background-image: linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url('${slide.image}');">
            <div class="container">
                <div class="hero-content">
                    <h1>${slide.title}</h1>
                    <p>${slide.description}</p>
                    <div class="hero-buttons">
                        <a href="contacto.html" class="btn btn-primary-custom me-3">Contactar</a>
                        <a href="pdf/docs/catalogo_fabricacion.pdf" class="btn btn-outline-custom">Catálogo Fabricación</a>
                        <a href="pdf/docs/catalogo_productos.pdf" class="btn btn-outline-custom">Catálogo Producto</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    new Swiper('.mySwiper', {
        loop: true,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        effect: 'fade',
        fadeEffect: { crossFade: true }
    });
}

function renderServices() {
    const container = document.getElementById('servicesContainer');
    if(container) {
        container.innerHTML = services.map(s => `
            <div class="col-md-4" data-aos="zoom-in-up">
                <div class="service-card">
                    <div class="service-img"><img src="${s.img}" alt="${s.title}"></div>
                    <div class="service-body">
                        <h4>${s.title}</h4>
                        <p>${s.text}</p>
                        <a href="javascript:void(0);" onclick="verPDF('${s.pdf}', '${s.title}')" class="btn btn-primary-custom btn-sm">Ver más</a>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderGallery(filter = 'all') {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    
    let filtered = galleryImages;
    if (filter !== 'all') filtered = galleryImages.filter(img => img.category === filter);
    
    grid.innerHTML = filtered.map(item => `
        <div class="col-md-4 col-sm-6 gallery-item" data-category="${item.category}">
            <img src="${item.img}" alt="${item.title}">
            <div class="gallery-overlay" onclick="openImageModal('${item.img}')">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');
}

function renderClients() {
    const row = document.getElementById('clientsRow');
    if(row) {
        row.innerHTML = clients.map(c => `
            <div class="col-md-2 col-4 client-item">
                <img src="${c}" alt="cliente" class="img-fluid">
            </div>
        `).join('');
    }
}

window.openImageModal = (src) => {
    const modalHtml = `
        <div class="modal fade" id="imageModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content bg-transparent border-0">
                    <div class="modal-body text-center">
                        <img src="${src}" class="img-fluid rounded" style="max-height: 80vh;">
                        <button type="button" class="btn btn-light mt-3" data-bs-dismiss="modal">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    if(document.getElementById('imageModal')) document.getElementById('imageModal').remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
    document.getElementById('imageModal').addEventListener('hidden.bs.modal', function(){ this.remove(); });
};

window.verPDF = (pdfUrl, productName) => {
    if (pdfUrl) {
        window.open(pdfUrl, '_blank');
    } else {
        console.error('PDF no encontrado');
    }
};

function initFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', function() {
            btns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            renderGallery(filter);
        });
    });
}

window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 100) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

document.addEventListener('DOMContentLoaded', function() {
    renderHero();
    renderServices();
    renderGallery('all');
    renderClients();
    initFilters();
    console.log("Sitio actualizado con sistema dinámico y animaciones modernas");
});