document.getElementById('footerYear').textContent =
  '© ' + new Date().getFullYear() + ' GlassCups. Todos os direitos reservados.';

var currentPage = 'home';

function navigate(page) {
  var pages = ['home','produtos','sustentabilidade','contato','404'];
  pages.forEach(function(p) {
    var el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active');
  });

  var target = document.getElementById('page-' + page);
  if (!target) { page = '404'; target = document.getElementById('page-404'); }
  target.classList.add('active');
  currentPage = page;

  document.querySelectorAll('[data-page]').forEach(function(a) {
    a.classList.toggle('active', a.getAttribute('data-page') === page);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

var mobileOpen = false;
function toggleMobile() {
  mobileOpen = !mobileOpen;
  document.getElementById('mobileNav').classList.toggle('open', mobileOpen);
  document.getElementById('iconMenu').style.display  = mobileOpen ? 'none'  : 'block';
  document.getElementById('iconClose').style.display = mobileOpen ? 'block' : 'none';
}
function closeMobile() {
  mobileOpen = false;
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('iconMenu').style.display  = 'block';
  document.getElementById('iconClose').style.display = 'none';
}

function submitForm(e) {
  e.preventDefault();
  var alert = document.getElementById('formAlert');
  alert.classList.add('show');
  document.getElementById('contactForm').reset();
  setTimeout(function() { alert.classList.remove('show'); }, 3000);
}
