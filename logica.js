/* ---------------------------------------------------- Fondo Lottie y ScrollSpy de Navegación ------------------------------------------------ */

let currentActiveSectionId = 'Yo'; 

// Manejo del ScrollSpy (iluminar la sección activa en el menú de navegación)
function updateActiveNavLink(sectionId) {
    currentActiveSectionId = sectionId;
    
    const navLinks = document.querySelectorAll(".nav__link");
    navLinks.forEach(link => {
        link.classList.remove("active-link");
        
        if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active-link");
            
            if (window.innerWidth > 1150) {
                const indicator = document.querySelector(".nav__indicator");
                if (indicator) {
                    const itemRect = link.getBoundingClientRect();
                    const listRect = link.parentElement.parentElement.getBoundingClientRect();
                    const leftPosition = itemRect.left - listRect.left;
                    indicator.style.width = `${itemRect.width + 20}px`;
                    indicator.style.left = `${leftPosition - 10}px`;
                }
            }
        }
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateActiveNavLink(entry.target.id);
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => observer.observe(section));
}

// Inicializar el Lottie del fondo
function initBackgroundLottie() {
    const lottieBgContainer = document.getElementById('lottie-background');
    if (lottieBgContainer && typeof bodymovin !== 'undefined') {
        bodymovin.loadAnimation({
            container: lottieBgContainer,
            renderer: 'svg',     
            loop: true,          
            autoplay: true,      
            path: 'blurai.json', 
            rendererSettings: {
                preserveAspectRatio: 'xMidYMid slice' 
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initScrollSpy();
    initBackgroundLottie();
});

/* ---------------------------------------------------- Menú FAB Móvil ------------------------------------------------ */

function setupMobileFab() {
    const fabContainer = document.querySelector('.fab-menu-container');
    const mainFabToggle = document.getElementById('mainFabToggle');
    const mobileSpotifyBtn = document.getElementById('mobileSpotifyBtn');

    if (!fabContainer || !mainFabToggle) return;

    // Abrir/Cerrar menú al tocar el botón principal (+)
    mainFabToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que se cierre instantáneamente por el evento del document
        fabContainer.classList.toggle('open');
    });

    // Acción para la píldora de Spotify
    if (mobileSpotifyBtn) {
        mobileSpotifyBtn.addEventListener('click', () => {
            window.open('https://open.spotify.com/playlist/7BYeqYLgLrG8iWPNu2L4PN', '_blank');
            fabContainer.classList.remove('open'); // Cierra el menú tras hacer clic
        });
    }

    // Cerrar menú al hacer clic en la píldora del tema (mejora la UX)
    const themePill = fabContainer.querySelector('.theme-toggle-trigger');
    if (themePill) {
        themePill.addEventListener('click', () => {
            // Un breve retraso para permitir que la animación del sol/luna se note antes de cerrarse
            setTimeout(() => {
                fabContainer.classList.remove('open');
            }, 300);
        });
    }

    // Cerrar menú si el usuario toca cualquier otra parte de la pantalla
    document.addEventListener('click', (e) => {
        if (!fabContainer.contains(e.target) && fabContainer.classList.contains('open')) {
            fabContainer.classList.remove('open');
        }
    });
}

// Inicializar cuando el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
    setupMobileFab();
});


/* ------------------------------------------------------------- Efecto Menú ------------------------------------------- */
const links = document.querySelectorAll(".nav__link");
const indicator = document.querySelector(".nav__indicator");

function moveIndicator(element) {
    const itemRect = element.getBoundingClientRect();
    const listRect = element.parentElement.parentElement.getBoundingClientRect();
    const leftPosition = itemRect.left - listRect.left;
    
    indicator.style.width = `${itemRect.width + 20}px`;
    indicator.style.left = `${leftPosition - 10}px`;
}

links.forEach((link) => {
    link.addEventListener("click", (e) => {
        const currentItem = link.parentElement; // El li correspondiente
        const allItems = document.querySelectorAll(".nav__item");
        let foundCurrent = false;

        // 1. Gestión de clases activas y movimiento de burbuja
        links.forEach(l => l.classList.remove("active-link"));
        link.classList.add("active-link");
        moveIndicator(link);

        // 2. Lógica de "Empuje" para los hermanos
        allItems.forEach((item) => {
            // Limpiamos animaciones previas para poder repetir el efecto
            item.classList.remove("push-left", "push-right");
            
            if (item === currentItem) {
                foundCurrent = true; // Encontramos el pulsado
                return;
            }

            // Forzamos un reflow para que la animación se reinicie si se pulsa rápido
            void item.offsetWidth; 

            if (!foundCurrent) {
                // Los que están antes del pulsado se empujan a la izquierda
                item.classList.add("push-left");
            } else {
                // Los que están después se empujan a la derecha
                item.classList.add("push-right");
            }
        });

        // Opcional: Limpiar las clases después de que termine la animación (0.5s)
        setTimeout(() => {
            allItems.forEach(item => item.classList.remove("push-left", "push-right"));
        }, 500);
    });
});

// Inicialización
window.addEventListener('DOMContentLoaded', () => {
    const activeLink = document.querySelector('.active-link') || links[0];
    if(activeLink) {
        activeLink.classList.add("active-link");
        moveIndicator(activeLink);
    }
});

/* ---------------------------------------------------- Expansión de Tarjetas Secuencia ------------------------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
    const timelineCards = document.querySelectorAll('.timeline__card');
    
    timelineCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('is-expanded');
        });
    });
});

/* ---------------------------------------------------- FAQ & Chatbot IA Lottie ------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq__item');
    const answerArea = document.getElementById('faqAnswerArea');
    const answerText = document.getElementById('faqAnswerText');
    const lottieContainer = document.getElementById('lottie-ai');
    const faqContainer = document.querySelector('.faq__container'); 
    
    let lottieAnim = null;

    if (lottieContainer && typeof bodymovin !== 'undefined') {
        lottieAnim = bodymovin.loadAnimation({
            container: lottieContainer,
            renderer: 'svg',
            loop: false, 
            autoplay: false, 
            path: 'blurai.json' 
        });
    }

    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            faqItems.forEach(i => i.classList.remove('active'));
            
            item.classList.add('active');
            
            const respuesta = item.getAttribute('data-answer');
            answerText.textContent = respuesta;
            
            if (!faqContainer.classList.contains('has-selection')) {
                faqContainer.classList.add('has-selection');
            }
            
            if (!answerArea.classList.contains('visible')) {
                answerArea.classList.add('visible');
            }
            
            if (lottieAnim) {
                lottieAnim.stop(); 
                lottieAnim.play(); 
            }
        });
    });
});

/* ---------------------------------------------------- Modal Equipo Dinámico ------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('teamModal');
    const badgeIcons = document.querySelectorAll('.team__badge-icon');
    
    // Elementos donde se inyectará la información
    const modalImg = document.getElementById('modalImg');
    const modalName = document.getElementById('modalName');
    const modalRole = document.getElementById('modalRole');
    const modalList = document.getElementById('modalList');
    const modalFb = document.getElementById('modalFb');
    const modalIg = document.getElementById('modalIg');
    const modalWeb = document.getElementById('modalWeb');

    // Botones/áreas para cerrar el modal
    const closeBtnTop = document.getElementById('closeModalBtnTop');
    const closeBtnBottom = document.getElementById('closeModalBtnBottom');
    const overlay = document.getElementById('closeModalOverlay');

    // Función para abrir modal y cargar datos
    badgeIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            // Extraer nombre e imagen de la tarjeta visual en el DOM
            const column = icon.closest('.team__column');
            const name = column.querySelector('h4').textContent;
            const imgSrc = column.querySelector('.team__img').src;

            // Extraer atributos data específicos del icono clicado
            const rolePill = icon.getAttribute('data-role-pill') || 'PROFESIONAL DE LA SALUD';
            const fbLink = icon.getAttribute('data-fb') || '#';
            const igLink = icon.getAttribute('data-ig') || '#';
            const webLink = icon.getAttribute('data-web') || '#';
            
            // Parsear la trayectoria (Arreglo JSON)
            let trayectorias = [];
            try {
                trayectorias = JSON.parse(icon.getAttribute('data-trayectoria') || '[]');
            } catch (e) { console.error("Error al leer la trayectoria", e); }

            // Inyectar datos al Modal
            modalImg.src = imgSrc;
            modalName.textContent = name;
            modalRole.textContent = rolePill;
            modalFb.href = fbLink;
            modalIg.href = igLink;
            modalWeb.href = webLink;

            // Limpiar lista anterior y crear la nueva
            modalList.innerHTML = '';
            trayectorias.forEach(itemText => {
                const li = document.createElement('li');
                li.textContent = itemText;
                modalList.appendChild(li);
            });

            // Mostrar Modal animado
            modal.classList.add('active');
        });
    });

    // Funciones para cerrar modal
    const closeModal = () => modal.classList.remove('active');
    
    closeBtnTop.addEventListener('click', closeModal);
    closeBtnBottom.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
});

/* ---------------------------------------------------- Switch (Píldoras de Tema Multiplataforma) ------------------------------------------------ */
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    document.body.classList.add('alt-theme');
    updateThemeColor();
}

function enableLightMode() {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    document.body.classList.remove('alt-theme');
    updateThemeColor();
}

function saveUserPreference(isDarkMode) {
    localStorage.setItem('isDarkMode', isDarkMode);
}

function loadUserPreference() {
    return localStorage.getItem('isDarkMode') === 'true';
}

function applySystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        enableDarkMode();
    } else {
        enableLightMode();
    }
}

window.matchMedia('(prefers-color-scheme: dark)').addListener(e => {
    if (loadUserPreference() === null) { 
        const isDark = e.matches;
        if (isDark) enableDarkMode(); else enableLightMode();
        updateThemeIcons(isDark);
    }
});

// ACTUALIZA TODOS LOS ICONOS AUTOMÁTICAMENTE (MÓVIL Y DESKTOP)
function updateThemeIcons(isDark) {
    const themeIcons = document.querySelectorAll(".theme-icon");
    themeIcons.forEach(icon => {
        if (isDark) {
            icon.className = "theme-icon ri-moon-clear-fill"; // Cambia a Luna
            icon.style.transform = "rotate(360deg)";         // Efecto de giro
        } else {
            icon.className = "theme-icon ri-sun-fill";        // Cambia a Sol
            icon.style.transform = "rotate(0deg)";
        }
    });
}

// ESCUCHA EL CLIC EN CUALQUIERA DE LAS DOS PÍLDORAS
function setupThemeButtons() {
    const themeButtons = document.querySelectorAll(".theme-toggle-trigger");

    themeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const isDark = document.body.classList.contains('dark-mode');
            
            if (isDark) {
                enableLightMode();
                saveUserPreference(false);
                updateThemeIcons(false);
            } else {
                enableDarkMode();
                saveUserPreference(true);
                updateThemeIcons(true);
            }

            if (typeof updatePDFThumbnails === "function") {
                updatePDFThumbnails();
            }
        });
    });
}

function initializeMode() {
    const userPreference = loadUserPreference();

    if (userPreference !== null) {
        if (userPreference) {
            enableDarkMode();
            updateThemeIcons(true);
        } else {
            enableLightMode();
            updateThemeIcons(false);
        }
    } else {
        applySystemPreference();
        const isDarkSystem = document.body.classList.contains('dark-mode');
        updateThemeIcons(isDarkSystem);
    }
    
    setupThemeButtons();
}

document.addEventListener('DOMContentLoaded', () => {
    initializeMode();
});

function updateThemeColor() {
    const statusBarColor = getComputedStyle(document.body)
        .getPropertyValue('--status-bar-color')
        .trim();

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (metaThemeColor && statusBarColor) {
        metaThemeColor.setAttribute('content', statusBarColor);
    }
}