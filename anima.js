document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ELEMENTOS DE LA REVISTA (PÁGINAS) ---
    const pages = document.querySelectorAll('.page');
    const prevBtn = document.querySelector('.nav-arrow:first-of-type');
    const nextBtn = document.querySelector('.nav-arrow:last-of-type');
    const flipBook = document.querySelector('.flip-book');
    const magazineFrame = document.querySelector('.magazine-frame');
    
    let currentPage = 0;

    // --- 2. ELEMENTOS DE LA BARRA DE HERRAMIENTAS (TOOLBAR) ---
    // Seleccionamos los elementos basándonos en tu estructura CSS
    const btnLike = document.querySelector('.blue-toolbar .tool-icon:first-child');
    const zoomPlus = document.querySelector('.zoom-plus'); // Asegúrate de añadir esta clase en el HTML
    const zoomMinus = document.querySelector('.zoom-minus'); // Asegúrate de añadir esta clase en el HTML
    const zoomRange = document.querySelector('.zoom-bar');
    const btnShare = document.querySelector('.right-tools .tool-icon:first-child');
    const btnFull = document.querySelector('.right-tools .tool-icon:last-child');

    // --- 3. LÓGICA DE PASAR PÁGINA ---
    function updatePages() {
        pages.forEach((page, index) => {
            page.classList.remove('active', 'turning');
            if (index === currentPage) {
                page.classList.add('active');
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentPage < pages.length - 1) {
                const pageActual = pages[currentPage];
                pageActual.classList.add('turning'); 
                setTimeout(() => {
                    currentPage++;
                    updatePages();
                    pageActual.classList.remove('turning');
                }, 700); 
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                currentPage--;
                updatePages();
            }
        });
    }

    // --- 4. LÓGICA DE ZOOM ---
    function applyZoom(val) {
        if (flipBook) {
            // El zoom se aplica al contenedor flip-book
            flipBook.style.transform = `scale(${val})`;
            flipBook.style.transition = "transform 0.2s ease";
            if (zoomRange) zoomRange.value = val;
        }
    }

    // Si tu zoom-bar es un input range
    if (zoomRange && zoomRange.tagName === 'INPUT') {
        zoomRange.addEventListener('input', (e) => applyZoom(e.target.value));
    }

    // Botones + y -
    if (zoomPlus) {
        zoomPlus.addEventListener('click', () => {
            let newVal = parseFloat(zoomRange.value || 1) + 0.1;
            if (newVal <= 2) applyZoom(newVal);
        });
    }

    if (zoomMinus) {
        zoomMinus.addEventListener('click', () => {
            let newVal = parseFloat(zoomRange.value || 1) - 0.1;
            if (newVal >= 0.5) applyZoom(newVal);
        });
    }

    // --- 5. BOTONES DE INTERACCIÓN ---

    // Pantalla Completa
    if (btnFull) {
        btnFull.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                // magazineFrame es el contenedor que queremos agrandar
                magazineFrame.requestFullscreen().catch(err => {
                    console.error("Error al activar pantalla completa");
                });
            } else {
                document.exitFullscreen();
            }
        });
    }

    // Compartir (Copiar enlace)
    if (btnShare) {
        btnShare.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href);
            alert("¡Enlace de Aventuras Colombianas copiado!");
        });
    }
    
    // Botón Like
    if (btnLike) {
        btnLike.addEventListener('click', () => {
            btnLike.style.transition = "transform 0.2s";
            btnLike.style.transform = "scale(1.5)";
            setTimeout(() => {
                btnLike.style.transform = "scale(1)";
                btnLike.textContent = "❤️"; // Feedback visual
            }, 200);
        });
    }
});