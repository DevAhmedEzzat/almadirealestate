// Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY == 0) {
        header.style.background = 'rgba(23, 23, 201, 1)';
    } else if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.8)';
    } else {
        header.style.background = 'rgba(10, 10, 10, 0.8)';
    }
});

// Mobile Navigation Toggle
 document.getElementById('hamburger').addEventListener('click', function() {
    document.getElementById('nav-menu').classList.toggle('active');
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
        // Close mobile menu if open
        document.getElementById('nav-menu').classList.remove('active');
    });
});

// Animation for feature cards on scroll
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.hero-content').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.9s ease';
    observer.observe(card);
});

document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'all 0.9s ease';
    observer.observe(card);
});

document.querySelectorAll('.contact-form-container').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = `all 0.9s ease ${index * 0.1}s`;
    observer.observe(item);
});


// Translation data
const translations = {
    en: {
        'hero-title': "Experience Builds The Future",
        'subtitle': "Al Madi Real Estate Investment Company - Your trusted partner in premium real estate investments",
        'about-title': 'About Us',
        'about1-desc': 'With decades of experience in the real estate market, Al Madi Real Estate Investment and Supplies Company has established itself as a leading force in the industry.',
        'about2-desc': 'We combine deep market knowledge with innovative investment strategies to deliver exceptional results for our clients. Our commitment to quality and transparency has earned us the trust of investors across the region.',
        'service3-title': 'Digital Marketing',
        'service3-desc': 'Targeted advertising campaigns across social media, search engines, and real estate platforms to reach qualified buyers.',
        'service5-title': 'Market Analysis',
        'service5-desc': 'Comprehensive market research to determine optimal pricing strategies and target the right demographic.',
        'service6-title': 'Staging Consultation',
        'service6-desc': 'Professional advice on how to stage your property to maximize appeal and create emotional connections with buyers.',
        'service7-title': 'Construction & Contracting',
        'service7-desc': 'Full-scale construction services from foundation to finishing, delivering quality structures that stand the test of time.',
        'service8-title': 'Real Estate Development',
        'service8-desc': 'Strategic property development solutions, creating modern spaces that enhance communities and drive value.',
        'service9-title': 'Project Management',
        'service9-desc': 'Comprehensive project oversight ensuring timely delivery, budget control, and quality standards throughout.',
        'service10-title': 'Urban Planning',
        'service10-desc': 'Innovative urban development solutions that balance functionality, sustainability, and aesthetic appeal.',
        'service11-title': 'Maintenance Services',
        'service11-desc': 'Ongoing property maintenance and facility management to preserve and enhance your investment value.',
        'service12-title': 'Consultation',
        'service12-desc': 'Expert advisory services for real estate investments, development planning, and construction strategies.',
        'footer-title': 'Al Hamad Real Estate Investment',
        'footer-desc': "We provide strategic marketing solutions for real estate professionals and property owners looking to maximize their property's potential in today's competitive market.",
        'lang-text': 'العربية'
    },
    ar: {
        'hero-title': 'الخبرة تبني المستقبل',
        'subtitle': 'شركة الماضي للاستثمار العقاري - شريكك الموثوق في الاستثمارات العقارية المتميزة',
        'about-title': 'About Us',
        'about1-desc': 'بفضل خبرتها الممتدة لعقود من الزمن في سوق العقارات، نجحت شركة الماضي للاستثمار العقاري في ترسيخ مكانتها كقوة رائدة في هذه الصناعة',
        'about2-desc': 'نجمع بين المعرفة العميقة بالسوق واستراتيجيات الاستثمار المبتكرة لتحقيق نتائج استثنائية لعملائنا. التزامنا بالجودة والشفافية أكسبنا ثقة المستثمرين في جميع أنحاء المنطقة',
        'service3-title': 'التسويق الرقمي',
        'service3-desc': 'حملات إعلانية مستهدفة عبر وسائل التواصل الاجتماعي ومحركات البحث ومنصات العقارات للوصول إلى المشترين المؤهلين.',
        'service5-title': 'تحليل السوق',
        'service5-desc': 'دراسة سوقية شاملة لتحديد استراتيجيات التسعير الأمثل واستهداف الشريحة السكانية المناسبة.',
        'service6-title': 'استشارات تجهيز العقار',
        'service6-desc': 'نصائح احترافية حول كيفية تجهيز عقارك لزيادة جاذبيته وبناء علاقات عاطفية مع المشترين.',
            'service7-title': 'البناء والمقاولات',
        'service7-desc': 'خدمات البناء الكاملة من الأساس إلى التشطيب، وتوفير الهياكل عالية الجودة التي تصمد أمام اختبار الزمن.',
        'service8-title': 'تطوير العقارات',
        'service8-desc': 'حلول استراتيجية لتطوير العقارات، وإنشاء مساحات حديثة تعمل على تعزيز المجتمعات وتعزيز القيمة.',
        'service9-title': 'إدارة المشاريع',
        'service9-desc': 'الإشراف الشامل على المشاريع وضمان التسليم في الوقت المحدد، ومراقبة الميزانية، ومعايير الجودة.',
        'service10-title': 'التخطيط الحضري',
        'service10-desc': 'حلول مبتكرة للتطوير الحضري تحقق التوازن بين الوظيفة والاستدامة والجاذبية الجمالية.',
        'service11-title': 'خدمات الصيانة',
        'service11-desc': 'صيانة مستمرة للممتلكات وإدارة المرافق للحفاظ على قيمة استثمارك وتعزيزها.',
        'service12-title': 'الاستشارة',
        'service12-desc': 'خدمات استشارية متخصصة في الاستثمارات العقارية وتخطيط التطوير واستراتيجيات البناء.',
        'footer-title': 'الحمد للاستثمار العقاري',
        'footer-desc': 'نحن نقدم حلول تسويقية استراتيجية لمحترفي العقارات وأصحاب العقارات الذين يتطلعون إلى تعظيم إمكانات ممتلكاتهم في سوق اليوم التنافسي',
        'lang-text': 'English'
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    
    // Update HTML attributes
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Toggle RTL class on body
    document.body.classList.toggle('rtl', currentLang === 'ar');
    
    // Update all text content
    const currentTranslations = translations[currentLang];
    
    Object.keys(currentTranslations).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (key === 'hours-text') {
                element.innerHTML = currentTranslations[key];
            } else {
                element.textContent = currentTranslations[key];
            }
        }
    });

    // Add fade animation to content
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.opacity = '1';
    }, 150);
}

/** button (top)*/

const buttonTop= document.createElement('button');
buttonTop.innerHTML='top';
buttonTop.classList.add('button-top');
document.querySelector('body').appendChild(buttonTop);
document.addEventListener('scroll', function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        buttonTop.style.display = 'block';
    } else {
        buttonTop.style.display = 'none';
    }
});

buttonTop.addEventListener('click', function () {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
});

// Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Add some interactive effects
            const serviceCards = document.querySelectorAll('.service-card');
            serviceCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });
        });
