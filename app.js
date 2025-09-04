const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const movielist = ['videos/hero-1.mp4','videos/hero-2.mp4','videos/hero-3.mp4','videos/hero-4.mp4',];

let index = 0;
nextButton.addEventListener('click', function(){
    index += 1
    video.src = movielist[index];

    if (index == 3){
        index = -1;
    }

})
// Smooth scrolling for header links
document.querySelectorAll('header .head-right a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.textContent.trim().toLowerCase();
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Scroll to next section on "NEXT" button click
const nextBtn = document.querySelector('.next-btn');
nextBtn.addEventListener('click', () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// Scroll reveal animation (optional - add class in CSS)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.autoDisplay, .autoBlur, .autoTakeFull').forEach(el => {
    observer.observe(el);
});

// Footer icons - open in new tab
document.querySelectorAll('.footer ul li a').forEach(link => {
    link.setAttribute('target', '_blank');
});

// Contact button scroll
document.querySelector('.contact-section button').addEventListener('click', () => {
    alert("Contact functionality coming soon!");
});
