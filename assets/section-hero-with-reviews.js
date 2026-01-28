class HeroReviewsSlider {
    constructor() {
      this.init();
    }
  
    init() {
      // Find all hero review sections on the page
      const sections = document.querySelectorAll('.hero-reviews-section');
      
      sections.forEach((section) => {
        const swiperId = section.querySelector('.hero-reviews__swiper');
        if (!swiperId) return;
  
        const swiperElement = swiperId;
        const sectionId = swiperElement.id;
  
        if (typeof Swiper === 'undefined') {
          console.error('Swiper library is not loaded');
          return;
        }
  
        const testimonialsContainer = swiperElement.closest('.hero-reviews__testimonials');
        const nextButton = testimonialsContainer ? testimonialsContainer.querySelector('.hero-reviews__nav-button--next') : null;
        const prevButton = testimonialsContainer ? testimonialsContainer.querySelector('.hero-reviews__nav-button--prev') : null;
  
        const swiper = new Swiper(`#${sectionId}`, {
          slidesPerView: 1,
          spaceBetween: 30,
          pagination: {
            el: swiperElement.querySelector('.hero-reviews__pagination'),
            clickable: true,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active',
          },
          navigation: nextButton && prevButton ? {
            nextEl: nextButton,
            prevEl: prevButton,
          } : false,
          breakpoints: {
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 1,
              spaceBetween: 40,
            },
          },
        });
  
        swiperElement.swiperInstance = swiper;
      });
    }
  }
  
  document.addEventListener('DOMContentLoaded', function (e) {
    new HeroReviewsSlider()
  })
  