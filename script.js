// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Theme setup
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for theme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.replace('light-mode', 'dark-mode');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '<i class="fa-regular fa-sun"></i>';
    }

    // Toggle theme
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (body.classList.contains('light-mode')) {
                body.classList.replace('light-mode', 'dark-mode');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<i class="fa-regular fa-sun"></i>';
            } else {
                body.classList.replace('dark-mode', 'light-mode');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<i class="fa-regular fa-moon"></i>';
            }
        });
    }

    // Typing Effect
    const roleTextContainer = document.querySelector('.typing-text');
    if (roleTextContainer) {
        const textToType = "Electronics and Communication Engineering";
        let i = 0;
        roleTextContainer.innerHTML = `<span class="typed"></span><span class="cursor">|</span>`;
        const typedSpan = roleTextContainer.querySelector('.typed');
        
        function typeWriter() {
            if (i < textToType.length) {
                typedSpan.textContent += textToType.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Let cursor blink forever
                setInterval(() => {
                    const cursor = document.querySelector('.cursor');
                    if (cursor) cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
                }, 500);
            }
        }
        setTimeout(typeWriter, 5500); // Delayed to start after preloader finishes
    }

    // Preloader Animation
    const preloader = document.getElementById('intro-preloader');
    const screen1 = document.getElementById('intro-screen-1');
    const screen2 = document.getElementById('intro-screen-2');
    const welcomeText = document.querySelector('.intro-welcome');

    if (preloader && screen1 && screen2 && welcomeText) {
        // Welcome appears
        setTimeout(() => { 
            screen1.style.transition = 'opacity 0.6s ease'; 
            screen1.style.opacity = '1'; 
        }, 100);

        // After 1s, Welcome disappears
        setTimeout(() => { 
            screen1.style.transition = 'opacity 0.8s ease'; 
            screen1.style.opacity = '0'; 
            welcomeText.style.transition = 'transform 0.8s ease';
            welcomeText.style.transform = 'scale(0.85)';
        }, 1100);
        
        // Portfolio of Somala appears
        setTimeout(() => { 
            screen2.style.transition = 'opacity 0.8s ease'; 
            screen2.style.opacity = '1'; 
        }, 2000);

        // Portfolio of Somala disappears
        setTimeout(() => { 
            screen2.style.transition = 'opacity 0.8s ease'; 
            screen2.style.opacity = '0'; 
        }, 3000);

        // Preloader slides up
        setTimeout(() => {
            preloader.style.transition = 'transform 1.2s cubic-bezier(0.77, 0, 0.175, 1)';
            preloader.style.transform = 'translateY(-100%)';
        }, 4000);
    }
});
