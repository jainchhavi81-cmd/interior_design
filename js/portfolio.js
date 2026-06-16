document.addEventListener('DOMContentLoaded', () => {
  // 1. Portfolio Category Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Active button style toggling
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
          // Smooth fade out and display shifting
          const itemCategory = item.getAttribute('data-category');
          
          if (filterValue === 'all' || itemCategory === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // 2. Before & After Slider Logic
  const sliderContainer = document.querySelector('.before-after-container');
  if (sliderContainer) {
    const handleBar = sliderContainer.querySelector('.slider-handle-bar');
    const afterImage = sliderContainer.querySelector('.after-img');
    
    let isDragging = false;

    const startDragging = () => {
      isDragging = true;
      sliderContainer.classList.add('dragging');
    };

    const stopDragging = () => {
      isDragging = false;
      sliderContainer.classList.remove('dragging');
    };

    const moveSlider = (clientX) => {
      if (!isDragging) return;

      const rect = sliderContainer.getBoundingClientRect();
      const containerWidth = rect.width;
      const x = clientX - rect.left;

      // Restrict slider movements within container bounds
      let percentage = (x / containerWidth) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;

      // Update image split size and indicator handle bar location
      afterImage.style.width = `${percentage}%`;
      handleBar.style.left = `${percentage}%`;
    };

    // Mouse Listeners
    handleBar.addEventListener('mousedown', startDragging);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('mousemove', (e) => moveSlider(e.clientX));

    // Touch Listeners (Mobile compatibility)
    handleBar.addEventListener('touchstart', startDragging);
    window.addEventListener('touchend', stopDragging);
    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 0) {
        moveSlider(e.touches[0].clientX);
      }
    });

    // Add slider click support
    sliderContainer.addEventListener('click', (e) => {
      if (e.target !== handleBar && !handleBar.contains(e.target)) {
        isDragging = true;
        moveSlider(e.clientX);
        isDragging = false;
      }
    });
  }
});
