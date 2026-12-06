
// Mobile Navigation Toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when a link is clicked
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Page Navigation
const pages = [...document.querySelectorAll('main .page')];
const pageLinks = nav
  ? [...nav.querySelectorAll('a[href^="#"]')]
  : [];

const showPage = id => {
  const activePage = pages.find(page => page.id === id) || pages[0];

  if (!activePage) return;

  // Display the selected page
  pages.forEach(page => {
    const isActive = page === activePage;

    page.hidden = !isActive;
    page.classList.toggle('is-active', isActive);
  });

  // Update active navigation link
  pageLinks.forEach(link => {
    if (link.hash === `#${activePage.id}`) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Return to the top of the page
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// Handle navigation link clicks
const navigateToPage = event => {
  const link = event.currentTarget;
  const id = link.hash.slice(1);

  if (!pages.some(page => page.id === id)) return;

  event.preventDefault();

  if (window.location.hash !== link.hash) {
    window.history.pushState(null, '', link.hash);
  }

  showPage(id);

  // Close mobile navigation
  if (nav && navToggle) {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
};

// Navigation menu links
pageLinks.forEach(link => {
  link.addEventListener('click', navigateToPage);
});

// Other internal page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  if (nav && nav.contains(link)) return;

  link.addEventListener('click', navigateToPage);
});

// Display the correct page based on the URL
const showPageFromHash = () => {
  const pageId = window.location.hash.slice(1) || 'home';
  showPage(pageId);
};

// Browser back and forward navigation
window.addEventListener('popstate', showPageFromHash);
window.addEventListener('hashchange', showPageFromHash);

// Load the initial page
showPageFromHash();


// Photo Image Fallback
document.querySelectorAll('.photo-card').forEach(card => {
  const image = card.querySelector('.photo-image');
  const fallback = card.querySelector('.photo-fallback');

  if (!image || !fallback) return;

  const showFallback = () => {
    image.hidden = true;
    fallback.hidden = false;
  };

  const showImage = () => {
    image.hidden = false;
    fallback.hidden = true;
  };

  image.addEventListener('load', showImage);
  image.addEventListener('error', showFallback);

  // Check whether the image has already loaded
  if (image.complete) {
    if (image.naturalWidth > 0) {
      showImage();
    } else {
      showFallback();
    }
  }
});
