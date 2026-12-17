// Data cabang untuk mock-up multi-cabang interaktif Centra Dental Surabaya
const BRANCHES = {
  ploso: {
    statusLabel: 'Cabang Utama • Aktif',
    title: 'Centra Dental Ploso',
    address: 'Jl. Ploso Baru No. 118, Pacar Kembang, Kec. Tambaksari, Surabaya 60132',
    phoneDisplay: '0852-2388-6161',
    waNumber: '6285223886161',
    hours: 'Senin–Sabtu 12.00–21.00 WIB • Minggu Tutup',
    rating: '5.0 ★ (1.100+ Ulasan Pasien)',
    distance: '~650 m dari kawasan Pacar Kembang V, Tambaksari',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centra+Dental+Ploso+Jl.+Ploso+Baru+No.+118+Surabaya',
    selectValue: 'Centra Dental Ploso (Jl. Ploso Baru No. 118)'
  },
  timur: {
    statusLabel: 'Jaringan Surabaya • Cabang Timur',
    title: 'Centra Dental Surabaya Timur',
    address: 'Area Mulyorejo / Kertajaya, Surabaya Timur (Terhubung Pusat Reservasi Ploso)',
    phoneDisplay: '0852-2388-6161 (Pusat Reservasi)',
    waNumber: '6285223886161',
    hours: 'Senin–Sabtu 12.00–21.00 WIB • Konfirmasi Jadwal via WA',
    rating: 'Terintegrasi Reputasi Centra Dental 5.0 ★',
    distance: 'Akses cepat wilayah Surabaya Timur & sekitarnya',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centra+Dental+Surabaya',
    selectValue: 'Centra Dental Surabaya Timur'
  },
  pusat: {
    statusLabel: 'Jaringan Surabaya • Cabang Pusat/Selatan',
    title: 'Centra Dental Surabaya Pusat / Selatan',
    address: 'Area Surabaya Pusat / Selatan (Terhubung Pusat Reservasi Ploso)',
    phoneDisplay: '0852-2388-6161 (Pusat Reservasi)',
    waNumber: '6285223886161',
    hours: 'Senin–Sabtu 12.00–21.00 WIB • Konfirmasi Jadwal via WA',
    rating: 'Terintegrasi Reputasi Centra Dental 5.0 ★',
    distance: 'Akses mudah untuk pasien area Surabaya Pusat & Selatan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Centra+Dental+Surabaya',
    selectValue: 'Centra Dental Surabaya Pusat/Selatan'
  }
};

// 1. Live Open/Closed Status Indicator (WIB / Asia/Jakarta)
function updateLiveStatus() {
  const pill = document.getElementById('live-status-pill');
  if (!pill) return;

  const nowWib = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  const day = nowWib.getDay(); // 0 = Minggu, 1-6 = Senin-Sabtu
  const hour = nowWib.getHours();

  // Highlight hari ini di jadwal mingguan
  document.querySelectorAll('#schedule-list li').forEach((li) => {
    li.classList.toggle('today', Number(li.dataset.day) === day);
  });

  // Buka Senin-Sabtu 12.00 - 21.00 WIB
  const isOpen = day >= 1 && day <= 6 && hour >= 12 && hour < 21;

  if (isOpen) {
    pill.textContent = 'Buka Sekarang (s/d 21.00 WIB)';
    pill.className = 'status-pill status-open';
  } else if (day === 0) {
    pill.textContent = 'Tutup (Hari Minggu) • Buka Senin 12.00 WIB';
    pill.className = 'status-pill status-closed';
  } else if (hour < 12) {
    pill.textContent = 'Tutup • Buka Hari Ini Pukul 12.00 WIB';
    pill.className = 'status-pill status-closed';
  } else {
    pill.textContent = 'Tutup • Buka Kembali Besok 12.00 WIB';
    pill.className = 'status-pill status-closed';
  }
}

// 2. Mobile Navigation Toggle
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// 3. Service Category Filter
function initServiceFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.service-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Klik "Booking Layanan Ini" -> pilih layanan & scroll ke form
  const serviceSelect = document.getElementById('input-service');
  document.querySelectorAll('.btn-service-book').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedService = btn.dataset.service;
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// 4. Multi-Cabang Interactive Switcher
function initBranchSwitcher() {
  const tabs = document.querySelectorAll('.branch-tab');
  const branchSelect = document.getElementById('input-branch');

  const els = {
    statusLabel: document.getElementById('branch-status-label'),
    title: document.getElementById('branch-title'),
    address: document.getElementById('branch-address'),
    phone: document.getElementById('branch-phone'),
    hours: document.getElementById('branch-hours'),
    rating: document.getElementById('branch-rating'),
    distance: document.getElementById('branch-distance'),
    waDirect: document.getElementById('branch-wa-direct'),
    mapsDirect: document.getElementById('branch-maps-direct')
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.branch;
      const data = BRANCHES[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      els.statusLabel.textContent = data.statusLabel;
      els.title.textContent = data.title;
      els.address.textContent = data.address;
      els.phone.textContent = data.phoneDisplay;
      els.hours.textContent = data.hours;
      els.rating.textContent = data.rating;
      els.distance.textContent = data.distance;
      els.mapsDirect.href = data.mapsUrl;

      const waMsg = encodeURIComponent(
        `Halo Admin ${data.title}, saya ingin konsultasi dan buat janji temu.`
      );
      els.waDirect.href = `https://wa.me/${data.waNumber}?text=${waMsg}`;

      if (branchSelect) {
        branchSelect.value = data.selectValue;
      }
    });
  });
}

// 5. WhatsApp Pre-Reservation Form
function initBookingForm() {
  const form = document.getElementById('wa-booking-form');
  const dateInput = document.getElementById('input-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('input-name').value.trim();
    const phone = document.getElementById('input-phone').value.trim();
    const branch = document.getElementById('input-branch').value;
    const service = document.getElementById('input-service').value;
    const date = document.getElementById('input-date').value;
    const time = document.getElementById('input-time').value;
    const notes = document.getElementById('input-notes').value.trim();

    const message = [
      `Halo Admin *${branch}*, saya ingin membuat janji temu perawatan gigi:`,
      ``,
      `• *Nama Pasien:* ${name}`,
      `• *No. HP/WA:* ${phone}`,
      `• *Cabang Tujuan:* ${branch}`,
      `• *Layanan:* ${service}`,
      `• *Rencana Tanggal:* ${date}`,
      `• *Pilihan Jam:* ${time}`,
      notes ? `• *Keluhan:* ${notes}` : null,
      ``,
      `Mohon konfirmasi ketersediaan jadwal dokternya ya. Terima kasih!`
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/6285223886161?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

// 6. FAQ Accordion
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// 7. Scroll-linked hero video
function initScrollVideoScrub() {
  const scrollVideo = document.querySelector('.scroll-video');
  const heroSection = document.querySelector('.hero');
  const heroStage = document.querySelector('.hero-stage');
  const heroProgress = document.getElementById('hero-progress');
  const heroScrollCue = document.querySelector('.hero-scroll-cue');
  if (!scrollVideo || !heroSection || !heroStage || !heroProgress || !heroScrollCue) return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const readScrollProgress = () => {
    const sectionStart = window.scrollY + heroSection.getBoundingClientRect().top;
    const scrollDistance = Math.max(1, heroSection.offsetHeight - heroStage.offsetHeight);
    return clamp((window.scrollY - sectionStart) / scrollDistance, 0, 1);
  };

  const frameDuration = 1 / Number(scrollVideo.dataset.frameRate || 24);
  let metadataReady = scrollVideo.readyState >= HTMLMediaElement.HAVE_METADATA
    && Number.isFinite(scrollVideo.duration)
    && scrollVideo.duration > 0;
  let frameRequested = false;
  let displayedProgress = readScrollProgress();
  let targetProgress = displayedProgress;
  let lastTick = null;

  const syncVideo = (progress) => {
    if (!metadataReady || motionPreference.matches) return;
    if (scrollVideo.seeking) return;

    const endFrameTime = Math.max(0, scrollVideo.duration - frameDuration);
    const targetTime = progress * endFrameTime;
    if (Math.abs(targetTime - scrollVideo.currentTime) >= frameDuration / 2) {
      scrollVideo.currentTime = targetTime;
    }
  };

  const updateScrollProgress = (timestamp) => {
    frameRequested = false;
    if (motionPreference.matches) return;

    targetProgress = readScrollProgress();
    const elapsed = lastTick === null ? 16 : Math.min(timestamp - lastTick, 64);
    lastTick = timestamp;
    displayedProgress += (targetProgress - displayedProgress) * (1 - Math.exp(-elapsed / 48));
    if (Math.abs(targetProgress - displayedProgress) < 0.0001) displayedProgress = targetProgress;

    heroProgress.style.transform = `scaleX(${targetProgress})`;
    heroProgress.setAttribute('aria-valuenow', String(Math.round(targetProgress * 100)));
    heroScrollCue.style.opacity = String(1 - clamp(targetProgress / 0.06, 0, 1));
    heroScrollCue.inert = targetProgress > 0.06;
    heroScrollCue.setAttribute('aria-hidden', String(targetProgress > 0.06));
    syncVideo(displayedProgress);

    if (displayedProgress !== targetProgress) scheduleScrollUpdate();
    else lastTick = null;
  };

  const scheduleScrollUpdate = () => {
    if (frameRequested || motionPreference.matches) return;
    frameRequested = true;
    requestAnimationFrame(updateScrollProgress);
  };

  scrollVideo.pause();
  scrollVideo.addEventListener('seeked', () => syncVideo(displayedProgress));
  scrollVideo.addEventListener('loadedmetadata', () => {
    metadataReady = Number.isFinite(scrollVideo.duration) && scrollVideo.duration > 0;
    scheduleScrollUpdate();
  });
  scrollVideo.addEventListener('loadeddata', () => {
    if (!motionPreference.matches) scrollVideo.removeAttribute('poster');
    scheduleScrollUpdate();
  }, { once: true });

  if (metadataReady) scheduleScrollUpdate();
  if (scrollVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !motionPreference.matches) {
    scrollVideo.removeAttribute('poster');
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) {
      frameRequested = false;
      scrollVideo.pause();
    } else {
      if (scrollVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) scrollVideo.removeAttribute('poster');
      scheduleScrollUpdate();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateLiveStatus();
  initMobileNav();
  initServiceFilter();
  initBranchSwitcher();
  initBookingForm();
  initFaqAccordion();
  initScrollVideoScrub();
});
