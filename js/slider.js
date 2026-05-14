/**
 * Hero Slider Logic
 */

class HeroSlider {
    constructor() {
        this.sliderWrapper = document.querySelector('.slider-wrapper');
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.querySelector('.slider-prev');
        this.nextBtn = document.querySelector('.slider-next');
        this.currentIndex = 0;
        this.interval = 5000;
        this.timer = null;

        if (this.slides.length > 0) {
            this.init();
        }
    }

    init() {
        this.showSlide(this.currentIndex);
        this.startTimer();

        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.prevSlide();
                this.resetTimer();
            });
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.nextSlide();
                this.resetTimer();
            });
        }
    }

    showSlide(index) {
        this.slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
                slide.style.display = 'flex';
            } else {
                slide.style.display = 'none';
            }
        });
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.showSlide(this.currentIndex);
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.showSlide(this.currentIndex);
    }

    startTimer() {
        this.timer = setInterval(() => this.nextSlide(), this.interval);
    }

    resetTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new HeroSlider();
});
