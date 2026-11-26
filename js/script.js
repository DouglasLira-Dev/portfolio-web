/* Inicialização das funcionalidades */
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initThemeToggle();
    initLanguageToggle();
    initContactForm();
});

/* Função para inicializar o menu mobile */
function initMobileMenu() {
    /* Seleciona os elementos do menu mobile */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    /* Verifica se os elementos existem */
    if (!mobileToggle || !navMenu) return;

    /* Função para alternar o estado do menu mobile */
    const toggleMenu = (forceState) => {
        const isCurrentlyExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
        const isExpanded =
            typeof forceState === "boolean"
                ? forceState
                : !isCurrentlyExpanded;

        /* Atualiza os atributos ARIA e a classe do menu */
        mobileToggle.setAttribute("aria-expanded", String(isExpanded));
        mobileToggle.setAttribute(
            "aria-label",
            isExpanded ? "Fechar menu de navegação" : "Abrir menu de navegação"
        );

        /* Alterna a classe "active" no menu de navegação */
        navMenu.classList.toggle("active", isExpanded);
    };

    /* Adiciona o evento de clique ao botão de alternância do menu mobile */
    mobileToggle.addEventListener("click", () => {
        toggleMenu();
    });

    /* Adiciona eventos de clique aos links do menu para fechar o menu ao clicar */
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            toggleMenu(false);
        });
    });

    /* Adiciona evento de teclado para fechar o menu ao pressionar a tecla Escape */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navMenu.classList.contains("active")) {
            toggleMenu(false);
            mobileToggle.focus();
        }
    });
}