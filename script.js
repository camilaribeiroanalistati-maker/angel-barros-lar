/* =========================================
   WHATSAPP
========================================= */

// Número de WhatsApp para contato
const numeroWhatsApp = "5524993281135";


const botoesWhatsApp = document.querySelectorAll(".whatsapp");


botoesWhatsApp.forEach((botao) => {

    const mensagem =
        botao.getAttribute("data-message") ||
        "Olá! Gostaria de saber mais sobre a hospedagem.";

    const mensagemCodificada =
        encodeURIComponent(mensagem);

    botao.href =
        `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;

});


/* =========================================
   MENU MOBILE
========================================= */

const menuButton =
    document.getElementById("menuButton");

const menu =
    document.getElementById("menu");


menuButton.addEventListener("click", () => {

    menu.classList.toggle("active");

});


/* Fecha o menu quando clicar em algum link */

const linksMenu =
    document.querySelectorAll(".menu a");


linksMenu.forEach((link) => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});


/* =========================================
   ANIMAÇÃO DOS ELEMENTOS
========================================= */

const elementos = document.querySelectorAll(
    ".hero-content, .about-image, .about-text, .for-you, .section-title, .service-card, .benefit, .quote, .contact-box"
);

const observer = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("mostrar");
                observer.unobserve(entrada.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);


elementos.forEach((elemento) => {
    elemento.classList.add("animar");
    observer.observe(elemento);
});


/* =========================================
   LIGHTBOX + AI DESCRIPTION (SIMULATED)
========================================= */
// No additional gallery scripts — simple clickable cards only

// Carousel logic
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');

    let currentIndex = 0;

    function getCarouselConfig() {
        const rootStyles = getComputedStyle(document.documentElement);
        const spv = parseFloat(rootStyles.getPropertyValue('--slides-per-view')) || 1;
        const gap = parseFloat(rootStyles.getPropertyValue('--carousel-gap')) || 0;
        const visible = Math.max(1, Math.floor(spv));
        const maxIndex = Math.max(0, slides.length - visible);
        return { spv, gap, visible, maxIndex };
    }

    function updateButtons() {
        const cfg = getCarouselConfig();
        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= cfg.maxIndex;
    }

    function moveToIndex(index) {
        const cfg = getCarouselConfig();
        const slideWidth = slides[0].getBoundingClientRect().width;
        // clamp index to allowed range based on visible slides
        const clamped = Math.min(Math.max(index, 0), cfg.maxIndex);
        currentIndex = clamped;
        const offset = (slideWidth + cfg.gap) * clamped;
        track.style.transform = `translateX(-${offset}px)`;
        updateButtons();
    }

    // adjust track container height to fit the active image fully (no crop)
    function adjustContainerHeight(index) {
        const container = document.querySelector('.carousel-track-container');
        const img = slides[index].querySelector('img');
        if (!img || !container) return;
        // if image is already loaded, set height; otherwise wait for load
        const setHeight = () => {
            const naturalRatio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : null;
            // read CSS max height (e.g., 350px) to cap computed height
            const rootStyles = getComputedStyle(document.documentElement);
            const cssMax = parseInt(rootStyles.getPropertyValue('--carousel-max-height')) || 350;
            if (naturalRatio) {
                // container width determines displayed width
                const containerWidth = container.getBoundingClientRect().width;
                let desiredHeight = Math.round(containerWidth / naturalRatio);
                // cap to CSS max to keep card compact
                if (desiredHeight > cssMax) desiredHeight = cssMax;
                container.style.height = desiredHeight + 'px';
            } else {
                // fallback: use img height but also cap
                let h = Math.round(img.getBoundingClientRect().height);
                if (h > cssMax) h = cssMax;
                container.style.height = h + 'px';
            }
        };

        if (img.complete) setHeight();
        else img.addEventListener('load', setHeight, { once: true });
    }

    // resize observer to keep correct slide width
    window.addEventListener('resize', () => moveToIndex(currentIndex));

    // keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            if (currentIndex < slides.length - 1) moveToIndex(currentIndex + 1);
        } else if (e.key === 'ArrowLeft') {
            if (currentIndex > 0) moveToIndex(currentIndex - 1);
        }
    });

    nextButton.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) moveToIndex(currentIndex + 1);
    });

    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) moveToIndex(currentIndex - 1);
    });

    // init
    updateButtons();
    // set initial container height
    adjustContainerHeight(currentIndex);

    // when moving slides also adjust height
    const origMoveToIndex = moveToIndex;
    moveToIndex = function(index) {
        origMoveToIndex(index);
        adjustContainerHeight(index);
    };
});

// Add touch/swipe support for mobile
(() => {
    const track = document.querySelector('.carousel-track');
    if (!track) return;

    let startX = 0;
    let currentTranslate = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        // store current translateX
        const style = window.getComputedStyle(track);
        const matrix = new WebKitCSSMatrix(style.transform);
        currentTranslate = matrix.m41 || 0;
    }, {passive: true});

    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const dx = e.touches[0].clientX - startX;
        track.style.transform = `translateX(${currentTranslate + dx}px)`;
    }, {passive: true});

    track.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const dx = e.changedTouches[0].clientX - startX;
        isDragging = false;
        // threshold
        if (dx < -50) document.querySelector('.carousel-button.next')?.click();
        else if (dx > 50) document.querySelector('.carousel-button.prev')?.click();
        else {
            // snap back to current index
            moveToIndex(currentIndex);
        }
    });
})();

function generateSimulatedDescription(altText) {
    // Regras simples para criar uma descrição a partir do alt
    if (/quarto/i.test(altText)) {
        return 'Quarto acolhedor com iluminação suave, cama confortável e espaço pensado para descanso durante a recuperação.';
    }
    if (/sala/i.test(altText)) {
        return 'Sala de estar aconchegante, com poltronas e ambiente tranquilo, ideal para repouso e visitas curtas.';
    }
    if (/área externa|externa/i.test(altText)) {
        return 'Área externa agradável, com espaço para circulação e momentos de ar livre em privacidade.';
    }
    if (/área/i.test(altText)) {
        return 'Espaço funcional e bem-iluminado, pensado para atividades leves e conforto.';
    }
    return 'Espaço acolhedor, bem decorado e pensado para sua recuperação com privacidade e conforto.';
}