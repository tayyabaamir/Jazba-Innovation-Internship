import './input.css';
import './style.css';
import resumePDF from './asset/Resume.pdf';

// Initialize Vanta.js waves effect
let vantaEffect;
const initVanta = () => {
  if (typeof window !== 'undefined') {
    const vanta = window.VANTA;
    if (vanta) {
      vantaEffect = vanta.WAVES({
        el: '#vanta-bg',
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x141433,
        shininess: 35.00,
        waveHeight: 20.00,
        waveSpeed: 0.50,
        zoom: 0.75
      });
    }
  }
  return () => {
    if (vantaEffect) vantaEffect.destroy();
  };
};

// Initialize Vanta when the DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initVanta);
} else {
  initVanta();
}

// Clean up Vanta on component unmount
window.addEventListener('beforeunload', () => {
  if (vantaEffect) vantaEffect.destroy();
});

// Initialize EmailJS
const initEmailJS = () => {
  // Initialize EmailJS with your public key
  emailjs.init('G1T8QQix620IV_bjh'); // Replace with your actual public key from EmailJS dashboard

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitText = document.getElementById('submit-text');
  const submitSpinner = document.getElementById('submit-spinner');
  const formMessage = document.getElementById('form-message');

  const showMessage = (message, isError = false) => {
    formMessage.textContent = message;
    formMessage.className = `p-4 mb-4 rounded ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`;
    formMessage.classList.remove('hidden');
  };

  const resetForm = () => {
    contactForm.reset();
    submitBtn.disabled = false;
    submitText.textContent = 'Send Message';
    submitSpinner.classList.add('hidden');
  };

  // Form validation function
  const validateForm = () => {
    let isValid = true;
    
    // Reset all error messages
    document.querySelectorAll('[id$="-error"]').forEach(el => el.classList.add('hidden'));
    
    // Validate name
    const name = document.getElementById('from_name').value.trim();
    if (!name) {
      document.getElementById('name-error').classList.remove('hidden');
      isValid = false;
    }
    
    // Validate email
    const email = document.getElementById('from_email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      document.getElementById('email-error').classList.remove('hidden');
      document.getElementById('email-error').textContent = 'Please enter your email';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      document.getElementById('email-error').classList.remove('hidden');
      document.getElementById('email-error').textContent = 'Please enter a valid email address';
      isValid = false;
    }
    
    // Validate message
    const message = document.getElementById('message').value.trim();
    if (!message) {
      document.getElementById('message-error').classList.remove('hidden');
      isValid = false;
    }
    
    return isValid;
  };

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Validate form
      if (!validateForm()) {
        return; // Stop if validation fails
      }
      
      // Disable submit button and show loading state
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';
      submitSpinner.classList.remove('hidden');
      formMessage.classList.add('hidden');

      try {
        await emailjs.sendForm(
          'service_nxvx3bj',
          'template_gi3nsx9',
          contactForm
        );

        // Show success message
        showMessage('Your message has been sent successfully! I\'ll get back to you soon.', false);
        contactForm.reset(); // Reset form only on success
      } catch (error) {
        console.error('Failed to send email:', error);
        showMessage('Failed to send message. Please try again later or contact me directly at tayyabaamir47@gmail.com', true);
      } finally {
        // Re-enable submit button and reset loading state
        submitBtn.disabled = false;
        submitText.textContent = 'Send Message';
        submitSpinner.classList.add('hidden');
      }
    });
  }
};

// Initialize EmailJS when the DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEmailJS);
} else {
  initEmailJS();
}

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = mobileMenuBtn.querySelector('i');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  mobileMenuIcon.classList.toggle('fa-bars');
  mobileMenuIcon.classList.toggle('fa-times');
});


document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenuIcon.classList.add('fa-bars');
    mobileMenuIcon.classList.remove('fa-times');
  });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);


document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
  observer.observe(el);
});

const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


const resumeLink = document.querySelector('.btn-primary');
if (resumeLink) {
  resumeLink.addEventListener('click', (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Tayyab_Aamir_Ali_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

const contactForm = document.querySelector('form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
  
    if (!name || !email || !message) {
      alert('Please fill in all fields');
      return;
    }
    
   
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<div class="loading"></div> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon.');
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}


document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});


const skillProgressBars = document.querySelectorAll('.skill-progress-fill');
skillProgressBars.forEach(bar => {
  const width = bar.style.width;
  bar.style.width = '0%';
  
  setTimeout(() => {
    bar.style.width = width;
  }, 500);
});


const typingElement = document.querySelector('.typing-animation');
if (typingElement) {
  const text = typingElement.textContent;
  typingElement.textContent = '';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      typingElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  

  const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeWriter();
        typingObserver.unobserve(entry.target);
      }
    });
  });
  
  typingObserver.observe(typingElement);
}


window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-lg');
  } else {
    navbar.classList.remove('shadow-lg');
  }
});


const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
    
      img.classList.add('fade-in');
      
      imageObserver.unobserve(img);
    }
  });
});

images.forEach(img => {

  img.style.opacity = '1';
  imageObserver.observe(img);
});

document.querySelectorAll('.social-icon').forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.transform = 'translateY(-4px) scale(1.1)';
  });
  
  icon.addEventListener('mouseleave', () => {
    icon.style.transform = 'translateY(0) scale(1)';
  });
});


document.querySelectorAll('.card a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href') === '#') {
      e.preventDefault();
      alert('Demo link coming soon!');
    }
  });
});


document.querySelectorAll('.card').forEach(card => {
  const skillName = card.querySelector('.font-medium');
  if (skillName) {
    card.setAttribute('title', `Skill level: ${skillName.textContent}`);
  }
});

console.log('Portfolio loaded successfully!');
