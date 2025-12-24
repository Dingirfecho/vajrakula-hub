document.addEventListener('DOMContentLoaded', () => {
    // 1. GESTIÓN DE IDIOMA
    const savedLang = localStorage.getItem('vajrakula_lang') || 'es';
    setLanguage(savedLang);

    const btnEs = document.getElementById('btn-es');
    const btnEn = document.getElementById('btn-en');

    if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
    if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
});

function setLanguage(lang) {
    localStorage.setItem('vajrakula_lang', lang);
    
    // UI Botones
    document.querySelectorAll('.lang-switch button').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${lang}`);
    if(activeBtn) activeBtn.classList.add('active');

    // Textos
    document.querySelectorAll('[data-es]').forEach(el => {
        el.innerText = el.getAttribute(`data-${lang}`);
    });
}
