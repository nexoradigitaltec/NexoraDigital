const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const revealItems = document.querySelectorAll('.reveal');
const parallaxVisual = document.querySelector('[data-parallax]');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(item);
});

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navigation.classList.remove('open'));
});

if (parallaxVisual && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 10;
        const y = (event.clientY / window.innerHeight - 0.5) * 10;
        parallaxVisual.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
}

const projectTabs = document.querySelectorAll('.project-tab');
const projectFrame = document.querySelector('.project-frame');
const projectUrl = document.querySelector('.project-url');
const projectOpen = document.querySelector('.project-open');
const projectCopy = document.querySelector('.project-copy');

const projects = {
    hairstudio: {
        name: 'The Hair Studio',
        url: 'https://www.thehairstudio.com.br/',
        displayUrl: 'thehairstudio.com.br',
        category: 'Estética & experiência',
        title: 'Mais que um espaço.<br><em>Uma assinatura.</em>',
        description: 'Uma presença digital elegante que traduz cuidado, técnica e identidade em uma experiência clara para descobrir o studio e agendar com facilidade.'
    },
    apenido: {
        name: 'A. Penido',
        url: 'https://www.apenido.com.br/',
        displayUrl: 'apenido.com.br',
        category: 'Jurídico empresarial',
        title: 'Assuntos complexos.<br><em>Decisões claras.</em>',
        description: 'Um posicionamento estratégico que aproxima o jurídico empresarial das pessoas, transformando experiência e prevenção em confiança e segurança.'
    }
};

projectTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const project = projects[tab.dataset.project];
        if (!project) return;

        projectTabs.forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        projectFrame.src = project.url;
        projectFrame.className = 'project-frame';
        projectUrl.textContent = project.displayUrl;
        projectOpen.href = project.url;
        projectOpen.setAttribute('aria-label', `Abrir projeto ${project.name} em nova aba`);
        projectCopy.innerHTML = `
            <p class="project-category">${project.category}</p>
            <h3>${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <a class="button button-outline project-link" href="${project.url}" target="_blank" rel="noopener">Conhecer projeto <span>↗</span></a>
        `;
    });
});

document.querySelectorAll('[data-whatsapp-conversion]').forEach((link) => {
    link.addEventListener('click', () => {
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'whatsapp_click', {
                event_category: 'lead',
                event_label: 'Solicitar proposta'
            });
        }
    });
});