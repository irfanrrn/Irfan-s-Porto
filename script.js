(function () {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');
  const copyBtns = document.querySelectorAll('.btn-copy');
  const toast = document.getElementById('toast');
  const yearNow = document.getElementById('yearNow');

  yearNow.textContent = new Date().getFullYear();

  try {
    if (localStorage.getItem('portfolio_theme') === 'dark') {
      body.classList.add('dark');
      themeToggle.textContent = '☀️';
    }
  } catch (e) {}

  themeToggle.addEventListener('click', function () {
    const isDark = body.classList.toggle('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    try {
      localStorage.setItem('portfolio_theme', isDark ? 'dark' : 'light');
    } catch (e) {}
  });

  menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      cards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2000);
  }

  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const url = btn.getAttribute('data-url');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast('Link berhasil disalin!');
        }).catch(function () {
          fallbackCopy(url);
        });
      } else {
        fallbackCopy(url);
      }
    });
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Link berhasil disalin!');
    } catch (e) {
      showToast('Gagal menyalin link');
    }
    document.body.removeChild(ta);
  }
})();
