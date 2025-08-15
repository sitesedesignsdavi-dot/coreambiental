document.addEventListener('DOMContentLoaded', function() {
    // Menu Hamburger
    const hamburger = document.querySelector(".hamburger");
    const nav = document.querySelector(".nav");
    const menu = document.querySelector(".menu");
    const body = document.body;
    const menuLinks = document.querySelectorAll(".menu li a");

    // Função para abrir/fechar menu
    function toggleMenu() {
        hamburger.classList.toggle("active");
        nav.classList.toggle("active");
        menu.classList.toggle("active");
        body.classList.toggle("no-scroll");
    }

    // Evento de clique no hamburger
    hamburger.addEventListener("click", toggleMenu);

    // Fechar menu ao clicar em um link
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (nav.classList.contains("active")) {
                toggleMenu();
            }
        });
    });

    // Fechar menu ao clicar fora (opcional)
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('active') && 
            !e.target.closest('.nav') && 
            !e.target.classList.contains('hamburger')) {
            toggleMenu();
        }
    });

    // Animação fade-in
    const fadeElements = document.querySelectorAll(".fade-in");
    fadeElements.forEach(el => {
        el.classList.add("show");
    });

    // Suaviza scroll para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Atualiza ano do footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});