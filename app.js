(() => {
  const WA_NUMBER = '6285777889452';

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Greeting Popup
  const greetingPopup = document.getElementById('greetingPopup');
  const greetingClose = document.getElementById('greetingClose');
  const greetingAction = document.getElementById('greetingAction');

  if (greetingPopup) {
    const showTimer = window.setTimeout(() => {
      if (window.innerWidth > 768) {
        greetingPopup.hidden = false;
      }
    }, 1200);

    const dismissGreeting = () => {
      window.clearTimeout(showTimer);
      greetingPopup.hidden = true;
    };

    greetingClose?.addEventListener('click', dismissGreeting);
    greetingAction?.addEventListener('click', dismissGreeting);
  }

  // 3. Testimonial Slider
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    const slides = Array.from(track.children);
    let currentIndex = 0;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimoni ${idx + 1}`);
      dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function updateSlider() {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
      } else {
        track.style.transform = 'none';
      }
      dots.forEach((dot, idx) => {
        dot.setAttribute('aria-selected', idx === currentIndex ? 'true' : 'false');
      });
    }

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      updateSlider();
    }

    prevBtn.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        goToSlide(currentIndex - 1);
      } else {
        const first = track.firstElementChild;
        const last = track.lastElementChild;
        if (first && last) track.insertBefore(last, first);
      }
    });

    nextBtn.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        goToSlide(currentIndex + 1);
      } else {
        const first = track.firstElementChild;
        if (first) track.appendChild(first);
      }
    });

    window.addEventListener('resize', updateSlider);
    updateSlider();
  }

  // 4. FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const answer = targetId ? document.getElementById(targetId) : null;

      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });

  // 5. Consultation Form -> WhatsApp
  const consultForm = document.getElementById('consultForm');
  const namaInput = document.getElementById('namaLengkap');
  const namaError = document.getElementById('namaError');

  if (consultForm && namaInput && namaError) {
    namaInput.addEventListener('input', () => {
      if (namaInput.value.trim()) {
        namaError.hidden = true;
      }
    });

    consultForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nama = namaInput.value.trim();
      if (!nama) {
        namaError.hidden = false;
        namaInput.focus();
        return;
      }

      const keluhan = document.getElementById('keluhanUtama')?.value.trim() || '-';
      const harapan = document.getElementById('harapanTerapi')?.value.trim() || '-';
      const tempat = document.getElementById('tempatTerapi')?.value || 'Datang ke Klinik Setu (Tanpa Tarif / Sukarela)';
      const wilayah = document.getElementById('wilayah')?.value || '-';
      const alamat = document.getElementById('alamatLengkap')?.value.trim() || '-';

      const pilihanTempatText =
        tempat.includes('Homecare') && wilayah !== '-'
          ? `Homecare (${wilayah})`
          : tempat.includes('Homecare')
          ? 'Homecare'
          : 'Klinik Setu';

      const wilayahAlamatText =
        wilayah !== '-' && alamat !== '-'
          ? `${wilayah} — ${alamat}`
          : wilayah !== '-'
          ? wilayah
          : alamat;

      const message = [
        'Halo Solusi Sehat Suheri, saya ingin konsultasi terapi pengobatan:',
        `• Nama: ${nama}`,
        `• Keluhan Utama: ${keluhan}`,
        `• Harapan Setelah Terapi: ${harapan}`,
        `• Pilihan Tempat: ${pilihanTempatText}`,
        `• Wilayah / Alamat: ${wilayahAlamatText}`,
        'Mohon informasi ketersediaan jadwalnya. Terima kasih.'
      ].join('\n');

      const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // 6. Floating Button Menu
  const floatingBtn = document.getElementById('floatingBtn');
  const floatingMenu = document.getElementById('floatingMenu');
  const floatingFormLink = document.getElementById('floatingFormLink');

  if (floatingBtn && floatingMenu) {
    floatingBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = floatingBtn.getAttribute('aria-expanded') === 'true';
      floatingBtn.setAttribute('aria-expanded', String(!isOpen));
      floatingMenu.hidden = isOpen;
    });

    floatingFormLink?.addEventListener('click', () => {
      floatingBtn.setAttribute('aria-expanded', 'false');
      floatingMenu.hidden = true;
    });

    document.addEventListener('click', (event) => {
      if (!floatingMenu.hidden && !floatingMenu.contains(event.target) && event.target !== floatingBtn) {
        floatingBtn.setAttribute('aria-expanded', 'false');
        floatingMenu.hidden = true;
      }
    });
  }
})();
