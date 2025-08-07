const messages = [
    "Payez en 2x, 3x et en 4x sans frais en CB !",
    "Livraison OFFERTE dans toute la France à partir de 2000€ d'achat !"
  ];

  let currentMessage = 0;
  const textElement = document.getElementById("announcementText");

  function showMessage(index) {
    textElement.style.opacity = 0;
    setTimeout(() => {
      textElement.textContent = messages[index];
      textElement.style.opacity = 1;
    }, 300);
  }

  function nextMessage() {
    currentMessage = (currentMessage + 1) % messages.length;
    showMessage(currentMessage);
  }

  function prevMessage() {
    currentMessage = (currentMessage - 1 + messages.length) % messages.length;
    showMessage(currentMessage);
  }

  // Auto message change every 5 seconds
  setInterval(nextMessage, 5000);
 function toggleAccessoires() {
    const menu = document.getElementById("accessoiresMenu");
    menu.classList.toggle("active");
  }

  // Optional: close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    const menu = document.getElementById("accessoiresMenu");
    const link = document.getElementById("accessoiresLink");
    if (!link.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("active");
    }
  });

    // Special offer animation
    const specialOffer = document.getElementById('specialOffer');
    setInterval(() => {
      specialOffer.classList.add('animate');
      setTimeout(() => {
        specialOffer.classList.remove('animate');
      }, 1000);
    }, 5000);
document.querySelectorAll('.faq-box').forEach(box => {
    box.addEventListener('click', () => {
      box.classList.toggle('open');
    });
  });
     const slider = document.getElementById('reviewSlider');
  let currentScroll = 0;

  function slideReviews(dir) {
    const cardWidth = slider.querySelector('.review-card').offsetWidth + 20; // margin
    const visibleCards = Math.floor(slider.parentElement.offsetWidth / cardWidth);
    const maxScroll = (slider.children.length - visibleCards) * cardWidth;

    currentScroll += dir * cardWidth;

    if (currentScroll < 0) currentScroll = 0;
    if (currentScroll > maxScroll) currentScroll = 0; // loop around

    slider.style.transform = `translateX(-${currentScroll}px)`;
  }

  // Auto Slide every 2 seconds
  setInterval(() => slideReviews(1), 2000);
