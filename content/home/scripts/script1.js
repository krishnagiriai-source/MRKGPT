// ─── Navbar scroll ───
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // ─── Mobile menu ───
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  function closeMobile() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  // ─── Scroll reveal ───
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ─── Counter animation ───
  function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); return; }
      el.textContent = Math.floor(start).toLocaleString();
    }, 16);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-counter').forEach(el => counterObserver.observe(el));

  // Hero stats animation
  document.querySelectorAll('.hero-stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    setTimeout(() => animateCounter(el, target, 1500), 1200);
  });

  // ─── Product filter + search ───
  const productTabs = document.querySelectorAll('.cuisine-tab');
  const productCards = document.querySelectorAll('.product-card');
  const searchInput = document.getElementById('productSearch');
  const productEmpty = document.getElementById('productEmpty');
  let activeFilter = 'all';

  function filterProducts() {
    const searchTerm = (searchInput?.value || '').toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach(card => {
      const cuisine = card.dataset.cuisine || '';
      const text = card.textContent.toLowerCase();
      const matchesFilter = activeFilter === 'all' || cuisine === activeFilter;
      const matchesSearch = text.includes(searchTerm);

      if (matchesFilter && matchesSearch) {
        card.classList.add('show');
        visibleCount++;
      } else {
        card.classList.remove('show');
      }
    });

    if (productEmpty) {
      productEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  productTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      productTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      filterProducts();
    });
  });

  if (searchInput) searchInput.addEventListener('input', filterProducts);
  filterProducts();

  // ─── City map data ───
  const cityData = {
    mumbai: {
      name: 'Mumbai', type: 'Head Office',
      address: 'Vijay House Ground Floor, Devidayal compound, near Samriddhi Garden,\nBhandup West, Mumbai, Maharashtra 400078',
      phone: 'Tel:02266479999 / Customer Care Toll Free Number - 18008893701',
      email: 'customer.care@mrkfoods.in',
      maps: 'https://share.google/hsgad74JKpyUZ3x5V'
    },
    pune: {
      name: 'Pune', type: 'Regional Branch',
      address: '45, Kalyani Nagar\nPune, Maharashtra 411006',
      phone: '+91 20 9876 5432',
      email: 'pune@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Kalyani+Nagar+Pune'
    },
    delhi: {
      name: 'New Delhi', type: 'North India Hub · Branch',
      address: '78, Industrial Area, Phase 2\nNew Delhi 110020',
      phone: '+91 11 9876 5432',
      email: 'delhi@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Industrial+Area+Delhi'
    },
    kolkata: {
      name: 'Kolkata', type: 'East India Branch',
      address: '92, Park Street\nKolkata, West Bengal 700016',
      phone: '+91 33 9876 5432',
      email: 'kolkata@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Park+Street+Kolkata'
    },
    jaipur: {
      name: 'Jaipur', type: 'Branch',
      address: 'C-15, Vaishali Nagar\nJaipur, Rajasthan 302021',
      phone: '+91 141 987 6543',
      email: 'jaipur@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Vaishali+Nagar+Jaipur'
    },
    hyderabad: {
      name: 'Hyderabad', type: 'South India Hub · Branch',
      address: '55, Banjara Hills Road 10\nHyderabad, Telangana 500034',
      phone: '+91 40 9876 5432',
      email: 'hyderabad@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad'
    },
    chennai: {
      name: 'Chennai', type: 'Regional Branch',
      address: '211, T. Nagar\nChennai, Tamil Nadu 600017',
      phone: '+91 44 9876 5432',
      email: 'chennai@mrkfoods.com',
      maps: 'https://maps.google.com/?q=T+Nagar+Chennai'
    },
    bangalore: {
      name: 'Bengaluru', type: 'South India Branch',
      address: '38, Koramangala 5th Block\nBengaluru, Karnataka 560095',
      phone: '+91 80 9876 5432',
      email: 'bangalore@mrkfoods.com',
      maps: 'https://maps.google.com/?q=Koramangala+Bangalore'
    }
  };
  let currentMapsUrl = '';

  function showCity(key) {
    const data = cityData[key];
    if (!data) return;
    document.getElementById('cityDefault').style.display = 'none';
    document.getElementById('cityActive').style.display = 'block';
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('cityType').textContent = data.type;
    document.getElementById('cityAddress').textContent = data.address;
    document.getElementById('cityPhone').textContent = data.phone;
    document.getElementById('cityEmail').textContent = data.email;
    currentMapsUrl = data.maps;
    document.querySelectorAll('.city-chip').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.city-chip').forEach(c => {
      if (c.textContent.toLowerCase().includes(key) || key.includes(c.textContent.toLowerCase().replace('ā', 'a').replace('ū', 'u'))) {
        c.classList.add('active');
      }
    });
    // Highlight city dot
    document.querySelectorAll('.city-dot circle.outer').forEach(c => { c.setAttribute('fill', 'rgba(201,168,76,0.06)'); });
    const dotEl = document.getElementById('dot-' + key);
    if (dotEl) dotEl.querySelector('.outer').setAttribute('fill', 'rgba(201,168,76,0.25)');
  }

  function openGoogleMaps() { window.open(currentMapsUrl, '_blank'); }

  // ─── Form handlers ───
  function handleEnquiry(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.form-submit');
    btn.textContent = '✓ Request Sent!';
    btn.style.background = '#25D366';
    setTimeout(() => { btn.textContent = 'Write to Us →'; btn.style.background = ''; }, 3000);
  }
  function handleSupport(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.form-submit');
    btn.textContent = '✓ Support Request Sent!';
    btn.style.background = '#25D366';
    setTimeout(() => { btn.textContent = 'Submit Support Request →'; btn.style.background = ''; }, 3000);
  }

  // ─── Active nav highlight ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  });

  // ─── Initial navbar state ───
  if (window.scrollY > 60) navbar.classList.add('scrolled');