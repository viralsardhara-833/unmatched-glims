// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Portfolio Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    workCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// Auto-select Booking Type when clicking a Service card CTA
const serviceLinks = document.querySelectorAll('.service-link');
const inquirySelect = document.getElementById('inquiryType');

serviceLinks.forEach(link => {
  link.addEventListener('click', () => {
    const selectedService = link.getAttribute('data-service');
    if (selectedService && inquirySelect) {
      inquirySelect.value = selectedService;
    }
  });
});

// Booking Form Submission (Web3Forms)
const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

bookingForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = new FormData(bookingForm);
  const accessKey = formData.get('access_key');

  // Demo fallback check if user hasn't added their Web3Forms key yet
  if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
    formStatus.textContent = 'Form preview ready! Add your free Web3Forms access key in index.html to receive live emails.';
    formStatus.className = 'form-status success';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  formStatus.textContent = '';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      formStatus.textContent = 'Thank you! Your booking inquiry has been sent. We will reply within 24 hours.';
      formStatus.className = 'form-status success';
      bookingForm.reset();
    } else {
      formStatus.textContent = result.message || 'Something went wrong. Please try again.';
      formStatus.className = 'form-status error';
    }
  } catch (error) {
    formStatus.textContent = 'Network error. Please email us directly at bookings@unmatchedglims.com.';
    formStatus.className = 'form-status error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Booking Inquiry';
  }
});
