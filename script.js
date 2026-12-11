const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !open);
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
document.querySelectorAll('.nav-cta').forEach((link) => {
  link.textContent = "Let's talk";
  link.removeAttribute('aria-label');
});
const socialLinks = {
  email: 'mailto:iamdeng1159@gmail.com',
  facebook: 'https://www.facebook.com/alfikdeng.abit/',
  x: 'https://x.com/iamdeng_',
  instagram: 'https://www.instagram.com/saint.sins/',
  whatsapp: 'https://wa.link/4rg7ef',
  linkedin: 'https://www.linkedin.com/in/achuoth-deng-jacob-4963753a9'
};
document.querySelectorAll('.social-button').forEach((link) => {
  const label = link.getAttribute('aria-label') || '';
  if (label.startsWith('Email') || link.getAttribute('href')?.startsWith('mailto:')) link.href = socialLinks.email;
  if (label.startsWith('Facebook')) { link.href = socialLinks.facebook; link.setAttribute('aria-label', 'Facebook — Alfik Deng Abit'); link.title = 'Facebook'; }
  if (label.startsWith('X')) { link.href = socialLinks.x; link.setAttribute('aria-label', 'X / Twitter — iamdeng_'); link.title = 'X / Twitter'; }
  if (label.startsWith('Instagram')) { link.href = socialLinks.instagram; link.setAttribute('aria-label', 'Instagram — saint.sins'); link.title = 'Instagram'; }
  if (label.startsWith('WhatsApp')) { link.href = socialLinks.whatsapp; link.setAttribute('aria-label', 'WhatsApp'); link.title = 'WhatsApp'; }
  if (label.startsWith('LinkedIn')) { link.href = socialLinks.linkedin; link.setAttribute('aria-label', 'LinkedIn — Achuoth Deng Jacob'); link.title = 'LinkedIn'; }
});
const sections = [...document.querySelectorAll('.portfolio-section[id], .resume[id]')];
const tabs = [...document.querySelectorAll('.page-tabs a')];
if ('IntersectionObserver' in window && sections.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) tabs.forEach((tab) => {
        const active = tab.getAttribute('href') === `#${entry.target.id}`;
        tab.classList.toggle('active', active);
        if (active) tab.setAttribute('aria-current', 'location'); else tab.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  sections.forEach((section) => observer.observe(section));
}
const photoInput = document.querySelector('#profile-photo-upload');
const photoPreview = document.querySelector('#profile-photo-preview');
const photoPlaceholder = document.querySelector('#profile-photo-placeholder');
const photoStatus = document.querySelector('#photo-status');
let currentPhotoUrl = null;
if (photoInput && photoPreview && photoPlaceholder) {
  photoInput.addEventListener('change', () => {
    const file = photoInput.files && photoInput.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      if (photoStatus) photoStatus.textContent = 'Please choose an image file.';
      photoInput.value = '';
      return;
    }
    if (currentPhotoUrl) URL.revokeObjectURL(currentPhotoUrl);
    currentPhotoUrl = URL.createObjectURL(file);
    photoPreview.src = currentPhotoUrl;
    photoPreview.hidden = false;
    photoPlaceholder.hidden = true;
    if (photoStatus) photoStatus.textContent = `Previewing ${file.name} locally.`;
  });
}
const whatsappButton = document.querySelector('.social-button[aria-label^="WhatsApp"]');
if (whatsappButton) whatsappButton.href = 'https://wa.link/4rg7ef';
const facebookButton = document.querySelector('.social-button[aria-label^="Facebook"]');
if (facebookButton) facebookButton.href = 'https://www.facebook.com/alfikdeng.abit/';
