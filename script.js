/* ================================================================
   LIFESTYLE INTERNATIONAL REALTY — Aime Guerra
   script.js  |  All interactive behaviors
   Sections:
     0. I18N       — Bilingual ES / EN support
     1. Navbar     — scroll state + mobile menu
     2. Scroll Reveal — entrance animations via IntersectionObserver
     3. Hero Stats — animated counter
     4. Hero Parallax — subtle depth effect
     5. Testimonials Slider — auto-advance, dots, swipe
     6. Contact Form — validation + success state
     7. Smooth Scroll — anchor offsets for fixed navbar
================================================================ */

'use strict';


/* ================================================================
   0. I18N — BILINGUAL ES / EN
   - Default language: Spanish (es)
   - Persisted in localStorage so the choice survives page reloads
   - Elements marked with data-i18n get textContent replaced
   - Elements marked with data-i18n-html get innerHTML replaced
     (used for headings that contain <em> or <br>)
   - Inputs/textareas marked with data-i18n-placeholder get their
     placeholder attribute replaced
================================================================ */

/* ----------------------------------------------------------------
   Translation strings
---------------------------------------------------------------- */
var TRANSLATIONS = {

    es: {
        /* Meta */
        'page-title':        'Aime Guerra | Lifestyle International Realty',
        'meta-description':  'Aime Guerra – Agente de Bienes Raíces | Lifestyle International Realty. Especialista en propiedades de lujo en Miami y el sur de la Florida.',

        /* Navbar */
        'nav-about':        'Sobre Mí',
        'nav-properties':   'Propiedades',
        'nav-why':          'Mi Diferencia',
        'nav-services':     'Servicios',
        'nav-testimonials': 'Clientes',
        'nav-contact':      'Consulta Gratis',

        /* Hero */
        'hero-eyebrow':        'Lifestyle International Realty',
        'hero-headline':       'Tu Próximo Hogar<br><em>Te Está Esperando</em>',
        'hero-tagline':        'Mi misión es acompañarte a encontrar más que una propiedad:<br>un lugar donde construir tu historia.',
        'hero-btn-consult':    'Agenda tu Consulta',
        'hero-btn-properties': 'Ver Propiedades',
        'hero-agent-title':    'Agente Licenciada &middot; Miami, FL',

        /* Stats */
        'stat-sold':       'Propiedades Vendidas',
        'stat-experience': 'Años de Experiencia',
        'stat-satisfied':  'Clientes Satisfechos',
        'stat-sales':      'En Ventas Totales',

        /* About */
        'about-label':  'Sobre Mí',
        'about-title':  'Con Dedicación,<br><em>Contigo en Cada Paso</em>',
        'about-accent': 'Años Sirviendo<br>a la Comunidad',
        'about-text-1': 'Soy Aime Guerra, agente de bienes raíces licenciada con Lifestyle International Realty, especializada en propiedades residenciales y de lujo en el sur de la Florida. Mi trabajo no termina con la firma de un contrato — comienza ahí.',
        'about-text-2': 'Nacida de la pasión por conectar familias con el hogar que merecen, he construido mi reputación sobre la confianza, la transparencia y resultados reales. Hablo tu idioma — literalmente y en cada aspecto del proceso.',
        'about-quote':  '"Con confianza, claridad y dedicación, estoy contigo en cada paso."',
        'cred-1-title': 'Agente Licenciada en Florida',
        'cred-1-sub':   'Licencia activa y en regla',
        'cred-2-title': 'Miembro de la NAR',
        'cred-2-sub':   'National Association of Realtors',
        'cred-3-title': 'Especialista Bilingüe',
        'cred-3-sub':   'Español e inglés · Comunidad latina',
        'about-btn':    'Habla conmigo hoy',

        /* Properties */
        'prop-label':    'Portafolio Exclusivo',
        'prop-title':    'Propiedades<br><em>Destacadas</em>',
        'prop-subtitle': 'Cada propiedad cuenta una historia. Aquí algunas de las que hemos hecho realidad.',
        'prop-badge-sale': 'En Venta',
        'prop-badge-sold': 'Vendida',
        'prop-1-title':    'Casa de Lujo en Coral Gables',
        'prop-1-location': 'Coral Gables, Miami · FL',
        'prop-1-spec-1':   '4 Hab.',
        'prop-1-spec-2':   '3 Baños',
        'prop-1-spec-4':   'Piscina',
        'prop-2-title':    'Penthouse con Vista al Mar',
        'prop-2-location': 'Brickell, Miami · FL',
        'prop-2-spec-1':   '2 Hab.',
        'prop-2-spec-2':   '2 Baños',
        'prop-2-spec-4':   'Terraza',
        'prop-3-title':    'Villa Frente al Canal',
        'prop-3-location': 'Miami Beach · FL',
        'prop-3-spec-1':   '5 Hab.',
        'prop-3-spec-2':   '4.5 Baños',
        'prop-3-spec-4':   'Muelle',
        'prop-link':       'Solicitar Información →',
        'prop-btn':        'Consultar Disponibilidad',

        /* Why */
        'why-label':  'Mi Diferencia',
        'why-title':  '¿Por qué elegir<br><em>a Aime Guerra?</em>',
        'why-desc':   'No soy solo tu agente. Soy tu aliada, tu traductora del proceso y la persona que se preocupa genuinamente por tu bienestar — antes, durante y después de cada transacción.',
        'why-1-title': 'Atención Personalizada',
        'why-1-desc':  'Cada cliente es único. Escucho tus metas y construyo una estrategia 100% adaptada a tu situación.',
        'why-2-title': 'Conocimiento del Mercado',
        'why-2-desc':  'Más de 8 años navegando el dinámico mercado de Miami. Sé cuándo comprar, cuándo negociar y cómo ganar.',
        'why-3-title': 'Comunicación Transparente',
        'why-3-desc':  'Sin sorpresas. Te mantengo informado en cada etapa con honestidad y claridad que te da paz mental.',
        'why-4-title': 'Red Profesional Premium',
        'why-4-desc':  'Acceso a listados exclusivos, prestamistas de confianza y una red de contactos que abre puertas.',

        /* Services */
        'srv-label':    'Lo que Ofrezco',
        'srv-title':    'Servicios para<br><em>Compradores y Vendedores</em>',
        'srv-buyers':   'Para Compradores',
        'srv-sellers':  'Para Vendedores',
        'srv-buy-1':    'Búsqueda personalizada de propiedades',
        'srv-buy-2':    'Análisis comparativo de mercado (CMA)',
        'srv-buy-3':    'Coordinación con prestamistas hipotecarios',
        'srv-buy-4':    'Negociación estratégica a tu favor',
        'srv-buy-5':    'Inspecciones y Due Diligence',
        'srv-buy-6':    'Acompañamiento hasta el cierre',
        'srv-buy-7':    'Asesoría post-compra sin costo adicional',
        'srv-btn-buy':  'Quiero Comprar',
        'srv-sell-1':   'Valuación profesional de tu propiedad',
        'srv-sell-2':   'Estrategia de precio basada en datos',
        'srv-sell-3':   'Fotografía y marketing de alto nivel',
        'srv-sell-4':   'Listing en MLS y plataformas premium',
        'srv-sell-5':   'Gestión de visitas y showings',
        'srv-sell-6':   'Negociación de ofertas con experiencia',
        'srv-sell-7':   'Cierre seguro y coordinado',
        'srv-btn-sell': 'Quiero Vender',

        /* Testimonials */
        'test-label': 'Lo que Dicen',
        'test-title': 'Palabras de<br><em>Mis Clientes</em>',
        'test-1-quote': '"Aime nos acompañó en cada paso de la compra de nuestra primera casa en Miami. Su paciencia, conocimiento y dedicación hicieron que un proceso complicado se sintiera seguro y hasta emocionante. ¡La recomiendo con los ojos cerrados!"',
        'test-1-role':  'Compradores · Doral, FL',
        'test-2-quote': '"Vendí mi casa en Coral Gables en menos de 3 semanas y al precio que pedía. Aime tiene una estrategia de marketing que funciona de verdad. Profesional, honesta y siempre disponible. No busques más."',
        'test-2-role':  'Vendedora · Coral Gables, FL',
        'test-3-quote': '"Como inversionista, necesito una agente que entienda números y oportunidades. Aime no solo entiende el mercado — lo domina. Ya hemos cerrado tres propiedades juntos y cada vez es mejor la experiencia."',
        'test-3-role':  'Inversionista · Miami Beach, FL',
        'test-4-quote': '"Llegué a Miami sin conocer nada del mercado inmobiliario aquí. Aime fue más que una agente — fue nuestra guía y nuestra tranquilidad. Encontramos el hogar perfecto para nuestra familia gracias a ella."',
        'test-4-role':  'Compradora · Kendall, FL',

        /* Contact */
        'contact-label':       'Hablemos',
        'contact-title':       'Agenda tu<br><em>Consulta Gratuita</em>',
        'contact-desc':        'Dar el primer paso hacia tu próxima propiedad no tiene que ser difícil. Cuéntame tu situación y construimos juntos el camino hacia tu meta.',
        'contact-phone-label': 'Teléfono',
        'contact-email-label': 'Correo',
        'contact-wa-label':    'WhatsApp',
        'contact-wa-sub':      'Escríbeme directo',

        /* Form */
        'form-title':             'Envíame un Mensaje',
        'form-name-label':        'Nombre',
        'form-name-placeholder':  'Tu nombre completo',
        'form-phone-label':       'Teléfono',
        'form-phone-placeholder': '+1 (305) 000-0000',
        'form-email-label':       'Correo electrónico',
        'form-email-placeholder': 'tucorreo@ejemplo.com',
        'form-interest-label':    '¿Qué te interesa?',
        'form-interest-default':  'Selecciona una opción',
        'form-interest-buy':      'Quiero Comprar una Propiedad',
        'form-interest-sell':     'Quiero Vender mi Propiedad',
        'form-interest-invest':   'Busco Invertir en Bienes Raíces',
        'form-interest-rent':     'Busco Propiedades en Alquiler',
        'form-interest-other':    'Otro / Consulta General',
        'form-budget-label':      'Presupuesto aproximado',
        'form-budget-default':    '¿Cuál es tu rango?',
        'form-budget-1':          'Menos de $300,000',
        'form-budget-2':          '$300,000 – $500,000',
        'form-budget-3':          '$500,000 – $800,000',
        'form-budget-4':          '$800,000 – $1,200,000',
        'form-budget-5':          'Más de $1,200,000',
        'form-msg-label':         'Mensaje',
        'form-msg-placeholder':   'Cuéntame más sobre lo que buscas...',
        'form-submit':            'Enviar Mensaje',
        'form-submitting':        'Enviando…',
        'form-note':              'Tu información es confidencial y nunca será compartida con terceros.',
        'form-success-title':     '¡Mensaje Enviado!',
        'form-success-msg':       'Gracias por contactarme. Te responderé dentro de las próximas 24 horas.',

        /* Footer */
        'footer-tagline':       'Mi misión es acompañarte a encontrar más que una propiedad: un lugar donde construir tu historia. Con confianza, claridad y dedicación, estoy contigo en cada paso.',
        'footer-nav-title':     'Navegación',
        'footer-nav-contact':   'Contacto',
        'footer-contact-title': 'Contacto',
        'footer-agent-role':    'Agente de Bienes Raíces Licenciada',
        'footer-location':      'Miami, Florida · Sur de la Florida',
        'footer-copyright':     '© 2025 Aime Guerra · Lifestyle International Realty. Todos los derechos reservados.',
        'footer-license':       'Agente de Bienes Raíces Licenciada en el Estado de Florida'
    },

    en: {
        /* Meta */
        'page-title':        'Aime Guerra | Lifestyle International Realty',
        'meta-description':  'Aime Guerra – Real Estate Agent | Lifestyle International Realty. Luxury property specialist in Miami and South Florida.',

        /* Navbar */
        'nav-about':        'About Me',
        'nav-properties':   'Properties',
        'nav-why':          'My Difference',
        'nav-services':     'Services',
        'nav-testimonials': 'Clients',
        'nav-contact':      'Free Consultation',

        /* Hero */
        'hero-eyebrow':        'Lifestyle International Realty',
        'hero-headline':       'Your Next Home<br><em>Is Waiting For You</em>',
        'hero-tagline':        'My mission is to help you find more than a property:<br>a place where you can build your story.',
        'hero-btn-consult':    'Schedule a Consultation',
        'hero-btn-properties': 'View Properties',
        'hero-agent-title':    'Licensed Agent &middot; Miami, FL',

        /* Stats */
        'stat-sold':       'Properties Sold',
        'stat-experience': 'Years of Experience',
        'stat-satisfied':  'Satisfied Clients',
        'stat-sales':      'In Total Sales',

        /* About */
        'about-label':  'About Me',
        'about-title':  'With Dedication,<br><em>With You Every Step</em>',
        'about-accent': 'Years Serving<br>the Community',
        'about-text-1': 'I am Aime Guerra, a licensed real estate agent with Lifestyle International Realty, specializing in residential and luxury properties in South Florida. My work doesn\'t end with the signing of a contract — it begins there.',
        'about-text-2': 'Born from a passion for connecting families with the home they deserve, I have built my reputation on trust, transparency, and real results. I speak your language — literally and in every aspect of the process.',
        'about-quote':  '"With confidence, clarity, and dedication, I am with you every step of the way."',
        'cred-1-title': 'Florida Licensed Agent',
        'cred-1-sub':   'Active and compliant license',
        'cred-2-title': 'NAR Member',
        'cred-2-sub':   'National Association of Realtors',
        'cred-3-title': 'Bilingual Specialist',
        'cred-3-sub':   'Spanish and English · Latin community',
        'about-btn':    'Talk to me today',

        /* Properties */
        'prop-label':    'Exclusive Portfolio',
        'prop-title':    'Featured<br><em>Properties</em>',
        'prop-subtitle': 'Every property tells a story. Here are some of the ones we\'ve made a reality.',
        'prop-badge-sale': 'For Sale',
        'prop-badge-sold': 'Sold',
        'prop-1-title':    'Luxury Home in Coral Gables',
        'prop-1-location': 'Coral Gables, Miami · FL',
        'prop-1-spec-1':   '4 Beds',
        'prop-1-spec-2':   '3 Baths',
        'prop-1-spec-4':   'Pool',
        'prop-2-title':    'Penthouse with Ocean View',
        'prop-2-location': 'Brickell, Miami · FL',
        'prop-2-spec-1':   '2 Beds',
        'prop-2-spec-2':   '2 Baths',
        'prop-2-spec-4':   'Terrace',
        'prop-3-title':    'Canal-Front Villa',
        'prop-3-location': 'Miami Beach · FL',
        'prop-3-spec-1':   '5 Beds',
        'prop-3-spec-2':   '4.5 Baths',
        'prop-3-spec-4':   'Dock',
        'prop-link':       'Request Information →',
        'prop-btn':        'Check Availability',

        /* Why */
        'why-label':  'My Difference',
        'why-title':  'Why choose<br><em>Aime Guerra?</em>',
        'why-desc':   'I\'m not just your agent. I\'m your ally, your guide through the process, and the person who genuinely cares about your well-being — before, during, and after every transaction.',
        'why-1-title': 'Personalized Attention',
        'why-1-desc':  'Every client is unique. I listen to your goals and build a strategy 100% tailored to your situation.',
        'why-2-title': 'Market Knowledge',
        'why-2-desc':  'Over 8 years navigating Miami\'s dynamic market. I know when to buy, when to negotiate, and how to win.',
        'why-3-title': 'Transparent Communication',
        'why-3-desc':  'No surprises. I keep you informed at every stage with honesty and clarity that gives you peace of mind.',
        'why-4-title': 'Premium Professional Network',
        'why-4-desc':  'Access to exclusive listings, trusted lenders, and a network of contacts that opens doors.',

        /* Services */
        'srv-label':    'What I Offer',
        'srv-title':    'Services for<br><em>Buyers and Sellers</em>',
        'srv-buyers':   'For Buyers',
        'srv-sellers':  'For Sellers',
        'srv-buy-1':    'Personalized property search',
        'srv-buy-2':    'Comparative Market Analysis (CMA)',
        'srv-buy-3':    'Mortgage lender coordination',
        'srv-buy-4':    'Strategic negotiation in your favor',
        'srv-buy-5':    'Inspections and Due Diligence',
        'srv-buy-6':    'Support through closing',
        'srv-buy-7':    'Post-purchase advisory at no extra cost',
        'srv-btn-buy':  'I Want to Buy',
        'srv-sell-1':   'Professional property valuation',
        'srv-sell-2':   'Data-driven pricing strategy',
        'srv-sell-3':   'High-level photography and marketing',
        'srv-sell-4':   'MLS listing and premium platforms',
        'srv-sell-5':   'Visit and showing management',
        'srv-sell-6':   'Expert offer negotiation',
        'srv-sell-7':   'Safe and coordinated closing',
        'srv-btn-sell': 'I Want to Sell',

        /* Testimonials */
        'test-label': 'What They Say',
        'test-title': 'Words from<br><em>My Clients</em>',
        'test-1-quote': '"Aime guided us through every step of buying our first home in Miami. Her patience, knowledge, and dedication made a complex process feel safe and even exciting. I recommend her wholeheartedly!"',
        'test-1-role':  'Buyers · Doral, FL',
        'test-2-quote': '"I sold my house in Coral Gables in less than 3 weeks at the asking price. Aime has a marketing strategy that truly works. Professional, honest, and always available. Look no further."',
        'test-2-role':  'Seller · Coral Gables, FL',
        'test-3-quote': '"As an investor, I need an agent who understands numbers and opportunities. Aime doesn\'t just understand the market — she dominates it. We\'ve closed three properties together and each experience gets better."',
        'test-3-role':  'Investor · Miami Beach, FL',
        'test-4-quote': '"I arrived in Miami knowing nothing about the real estate market here. Aime was more than an agent — she was our guide and our peace of mind. We found the perfect home for our family thanks to her."',
        'test-4-role':  'Buyer · Kendall, FL',

        /* Contact */
        'contact-label':       "Let's Talk",
        'contact-title':       'Schedule Your<br><em>Free Consultation</em>',
        'contact-desc':        "Taking the first step toward your next property doesn't have to be hard. Tell me your situation and together we'll build the path to your goal.",
        'contact-phone-label': 'Phone',
        'contact-email-label': 'Email',
        'contact-wa-label':    'WhatsApp',
        'contact-wa-sub':      'Message me directly',

        /* Form */
        'form-title':             'Send Me a Message',
        'form-name-label':        'Name',
        'form-name-placeholder':  'Your full name',
        'form-phone-label':       'Phone',
        'form-phone-placeholder': '+1 (305) 000-0000',
        'form-email-label':       'Email address',
        'form-email-placeholder': 'youremail@example.com',
        'form-interest-label':    'What are you interested in?',
        'form-interest-default':  'Select an option',
        'form-interest-buy':      'I Want to Buy a Property',
        'form-interest-sell':     'I Want to Sell My Property',
        'form-interest-invest':   'I Want to Invest in Real Estate',
        'form-interest-rent':     'I\'m Looking for Rental Properties',
        'form-interest-other':    'Other / General Inquiry',
        'form-budget-label':      'Approximate budget',
        'form-budget-default':    'What is your range?',
        'form-budget-1':          'Under $300,000',
        'form-budget-2':          '$300,000 – $500,000',
        'form-budget-3':          '$500,000 – $800,000',
        'form-budget-4':          '$800,000 – $1,200,000',
        'form-budget-5':          'Over $1,200,000',
        'form-msg-label':         'Message',
        'form-msg-placeholder':   'Tell me more about what you\'re looking for...',
        'form-submit':            'Send Message',
        'form-submitting':        'Sending…',
        'form-note':              'Your information is confidential and will never be shared with third parties.',
        'form-success-title':     'Message Sent!',
        'form-success-msg':       "Thank you for contacting me. I'll get back to you within the next 24 hours.",

        /* Footer */
        'footer-tagline':       'My mission is to help you find more than a property: a place where you can build your story. With confidence, clarity, and dedication, I am with you every step of the way.',
        'footer-nav-title':     'Navigation',
        'footer-nav-contact':   'Contact',
        'footer-contact-title': 'Contact',
        'footer-agent-role':    'Licensed Real Estate Agent',
        'footer-location':      'Miami, Florida · South Florida',
        'footer-copyright':     '© 2025 Aime Guerra · Lifestyle International Realty. All rights reserved.',
        'footer-license':       'Licensed Real Estate Agent in the State of Florida'
    }
};


/* ----------------------------------------------------------------
   I18N helpers — exposed so other modules can read the active lang
---------------------------------------------------------------- */
var i18n = (function () {
    var lang = localStorage.getItem('lang') || 'es';

    return {
        getLang: function ()  { return lang; },
        setLang: function (l) { lang = l; localStorage.setItem('lang', l); },
        t:       function (key) {
            var dict = TRANSLATIONS[lang];
            return (dict && dict[key] !== undefined) ? dict[key] : key;
        }
    };
}());


/* ----------------------------------------------------------------
   Apply language — walks the DOM and updates every marked element
---------------------------------------------------------------- */
function applyLanguage(lang) {
    i18n.setLang(lang);

    /* html[lang] attribute for accessibility / SEO */
    document.documentElement.lang = lang;

    /* Page title */
    document.title = i18n.t('page-title');

    /* Meta description */
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) { metaDesc.setAttribute('content', i18n.t('meta-description')); }

    /* Plain text nodes */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = i18n.t(el.getAttribute('data-i18n'));
    });

    /* Rich HTML nodes (headings with <em>, <br>, &middot; etc.) */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        el.innerHTML = i18n.t(el.getAttribute('data-i18n-html'));
    });

    /* Input / textarea placeholders */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        el.setAttribute('placeholder', i18n.t(el.getAttribute('data-i18n-placeholder')));
    });

    /* Sync toggle button active states */
    var toggle = document.getElementById('langToggle');
    if (toggle) {
        toggle.querySelectorAll('.lang-btn').forEach(function (btn) {
            var active = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }
}


/* ----------------------------------------------------------------
   Init i18n — wire toggle buttons, apply default language on load
---------------------------------------------------------------- */
(function initI18n() {
    var toggle = document.getElementById('langToggle');
    if (!toggle) { return; }

    toggle.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            applyLanguage(btn.getAttribute('data-lang'));
        });
    });

    /* Apply persisted or default (es) language */
    applyLanguage(i18n.getLang());
}());


/* ================================================================
   1. NAVBAR
   Adds .scrolled class to header when user scrolls past 60px.
   Mobile hamburger toggles the .open class on .nav-links.
================================================================ */

(function initNavbar() {
    var navbar    = document.getElementById('navbar');
    var hamburger = document.getElementById('hamburger');
    var navLinks  = document.getElementById('navLinks');

    if (!navbar) { return; }

    /* Scroll detection — toggle dark solid background */
    function onScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            var isOpen = navLinks.classList.toggle('open');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        /* Close mobile menu when any nav link is clicked */
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        /* Close on outside click */
        document.addEventListener('click', function (e) {
            if (
                navLinks.classList.contains('open') &&
                !navLinks.contains(e.target) &&
                !hamburger.contains(e.target)
            ) {
                navLinks.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }
}());


/* ================================================================
   2. SCROLL REVEAL
   Uses IntersectionObserver to add .visible to elements with
   classes: .reveal  .reveal-left  .reveal-right
   Each element animates once, then is unobserved.
================================================================ */

(function initReveal() {
    var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!elements.length) { return; }

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.10, rootMargin: '0px 0px -32px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
}());


/* ================================================================
   3. HERO STATS COUNTER
   Counts each .stat-number from 0 up to data-target value.
   Triggered once when the stats strip enters the viewport.
================================================================ */

(function initCounters() {
    var strip    = document.querySelector('.hero-stats');
    var counters = document.querySelectorAll('.stat-number');
    if (!strip || !counters.length) { return; }

    function animateCounter(el) {
        var target   = parseInt(el.getAttribute('data-target'), 10);
        var duration = 1600;
        var startTs  = performance.now();

        function step(now) {
            var elapsed  = now - startTs;
            var progress = Math.min(elapsed / duration, 1);
            /* Ease-out cubic */
            var eased    = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) { requestAnimationFrame(step); }
        }

        requestAnimationFrame(step);
    }

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    counters.forEach(animateCounter);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    observer.observe(strip);
}());


/* ================================================================
   4. HERO PARALLAX
   Moves the hero background image upward as the user scrolls.
================================================================ */

(function initParallax() {
    var heroBg = document.querySelector('.hero-bg img');
    if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }

    function onScroll() {
        var scrollY = window.pageYOffset;
        if (scrollY < window.innerHeight) {
            heroBg.style.transform = 'translateY(' + (scrollY * 0.28) + 'px)';
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
}());


/* ================================================================
   5. TESTIMONIALS SLIDER
   Auto-advances every 5 seconds.
   Navigation: prev/next buttons, dot indicators, touch swipe.
================================================================ */

(function initSlider() {
    var track    = document.getElementById('testimonialsTrack');
    var dotsWrap = document.getElementById('sliderDots');
    var prevBtn  = document.getElementById('sliderPrev');
    var nextBtn  = document.getElementById('sliderNext');

    if (!track) { return; }

    var slides      = track.querySelectorAll('.testimonial-slide');
    var total       = slides.length;
    var current     = 0;
    var autoplayTimer = null;

    /* Build dot buttons */
    var dots = [];
    slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1));
        dot.addEventListener('click', function () { goTo(i); resetAutoplay(); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
    });

    function goTo(index) {
        current = (index + total) % total;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';
        dots.forEach(function (d, i) {
            d.classList.toggle('active', i === current);
            d.setAttribute('aria-selected', String(i === current));
        });
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    if (nextBtn) { nextBtn.addEventListener('click', function () { next(); resetAutoplay(); }); }
    if (prevBtn) { prevBtn.addEventListener('click', function () { prev(); resetAutoplay(); }); }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { next(); resetAutoplay(); }
        if (e.key === 'ArrowLeft')  { prev(); resetAutoplay(); }
    });

    function startAutoplay()  { autoplayTimer = setInterval(next, 5000); }
    function resetAutoplay()  { clearInterval(autoplayTimer); startAutoplay(); }
    startAutoplay();

    /* Touch / swipe */
    var touchStartX = 0;
    track.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
        var delta = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 48) {
            if (delta > 0) { next(); } else { prev(); }
            resetAutoplay();
        }
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { clearInterval(autoplayTimer); } else { startAutoplay(); }
    });
}());


/* ================================================================
   6. CONTACT FORM
   Validates required fields, shows inline feedback, and renders
   a success confirmation after "submission" (replace the
   setTimeout block with a real fetch() call to your backend).
================================================================ */

(function initContactForm() {
    var form       = document.getElementById('contactForm');
    var successBox = document.getElementById('formSuccess');
    if (!form) { return; }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        /* Clear previous errors */
        form.querySelectorAll('.field-error').forEach(function (el) {
            el.classList.remove('field-error');
        });

        /* Validate required fields */
        var required = form.querySelectorAll('[required]');
        var isValid  = true;

        required.forEach(function (field) {
            if (!field.value.trim()) {
                field.classList.add('field-error');
                isValid = false;
            }
        });

        /* Email format check */
        var emailField = form.querySelector('#email');
        if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
            emailField.classList.add('field-error');
            isValid = false;
        }

        if (!isValid) {
            var firstError = form.querySelector('.field-error');
            if (firstError) { firstError.focus(); }
            return;
        }

        /* Submitting state — use current language string */
        var submitBtn    = form.querySelector('[type="submit"]');
        var originalText = submitBtn.textContent;
        submitBtn.textContent = i18n.t('form-submitting');
        submitBtn.disabled    = true;

        /* Simulate async submission — replace with fetch() to your endpoint */
        setTimeout(function () {
            form.style.display = 'none';

            if (successBox) {
                successBox.style.display = 'block';
                successBox.setAttribute('aria-hidden', 'false');
                successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 1200);
    });

    /* Remove error styling on user correction */
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
        field.addEventListener('input', function () {
            field.classList.remove('field-error');
        });
    });
}());


/* ================================================================
   7. SMOOTH SCROLL
   Offsets anchor scroll by the navbar height (78px) so sections
   aren't hidden behind the fixed header.
================================================================ */

(function initSmoothScroll() {
    var OFFSET = 78;

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href   = this.getAttribute('href');
            var target = document.querySelector(href);
            if (!target) { return; }

            e.preventDefault();
            var top = target.getBoundingClientRect().top + window.pageYOffset - OFFSET;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });
    });
}());
