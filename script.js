const typingElement = document.getElementById('typing');
        const phrases = ['HTML', 'CSS', 'JavaScript', 'React', 'Web Development'];
        let phraseIndex = 0;
        let letterIndex = 0;
        let currentPhrase = [];
        let isDeleting = false;
        let isEnd = false;

        function type() {
            isEnd = false;
            
            if (phraseIndex >= phrases.length) {
                phraseIndex = 0;
            }
            
            const currentPhraseText = phrases[phraseIndex];
            
            if (!isDeleting && letterIndex <= currentPhraseText.length) {
                currentPhrase.push(currentPhraseText[letterIndex]);
                letterIndex++;
                typingElement.innerHTML = currentPhrase.join('');
            }
            
            if (isDeleting && letterIndex >= 0) {
                currentPhrase.pop();
                letterIndex--;
                typingElement.innerHTML = currentPhrase.join('');
            }
            
            if (letterIndex === currentPhraseText.length) {
                isEnd = true;
                isDeleting = true;
            }
            
            if (isDeleting && letterIndex === 0) {
                currentPhrase = [];
                isDeleting = false;
                phraseIndex++;
            }
            
            const speedUp = Math.random() * 80 + 50;
            const normalSpeed = Math.random() * 300 + 200;
            const time = isEnd ? 2000 : isDeleting ? speedUp : normalSpeed;
            
            setTimeout(type, time);
        }

        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        const contactForm = document.getElementById('contactForm');
        const successModal = document.getElementById('successModal');
        const closeModal = document.querySelector('.close-modal');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                successModal.style.display = 'flex';
                contactForm.reset();
            }
        });

        closeModal.addEventListener('click', () => {
            successModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
        });

        const fadeElements = document.querySelectorAll('.fade-in');

        function checkScroll() {
            fadeElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('visible');
                }
            });
        }

        const skillBars = document.querySelectorAll('.skill-progress');

        function animateSkillBars() {
            skillBars.forEach(bar => {
                const barTop = bar.getBoundingClientRect().top;
                const barVisible = 150;
                
                if (barTop < window.innerHeight - barVisible) {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                }
            });
        }

        window.addEventListener('load', () => {
            type();
            checkScroll();
            animateSkillBars();
        });

        window.addEventListener('scroll', () => {
            checkScroll();
            animateSkillBars();
        });

        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
                header.style.boxShadow = 'none';
            }
        });
    