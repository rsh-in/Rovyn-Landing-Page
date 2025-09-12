/* Enhanced Contact Section - Rovyn Website */

// Initialize contact functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initEnhancedContact();
});

function initEnhancedContact() {
  // Get DOM elements
  const clientEmailInput = document.getElementById('client-email');
  const contactButtons = document.querySelectorAll('.contact-btn[data-inquiry]');
  const notificationToast = document.getElementById('notification-toast');
  const notificationMessage = document.getElementById('notification-message');

  // Check if required elements exist
  if (!clientEmailInput || !contactButtons.length || !notificationToast) {
    console.error('Enhanced contact elements not found');
    return;
  }

  // Add event listeners to contact buttons with capture=true for priority
  contactButtons.forEach((button, index) => {
    console.log(`🔗 Adding event listener to button ${index + 1}: ${button.getAttribute('data-inquiry')}`);
    button.addEventListener('click', function(e) {
      console.log('🚫 Preventing default and stopping propagation');
      e.preventDefault(); // Prevent any default button behavior
      e.stopPropagation(); // Stop event from bubbling up
      e.stopImmediatePropagation(); // Stop other listeners on same element
      handleInquiryClick(this);
      return false; // Extra prevention
    }, true); // Use capture phase for priority
  });

  // Email input validation on blur
  clientEmailInput.addEventListener('blur', function() {
    validateEmail(this.value.trim());
  });

  // Email input validation on input
  clientEmailInput.addEventListener('input', function() {
    if (this.classList.contains('invalid')) {
      validateEmail(this.value.trim());
    }
  });

  console.log('✅ Enhanced Contact functionality initialized');
}

function handleInquiryClick(button) {
  console.log('🔘 Contact button clicked:', button.getAttribute('data-inquiry'));
  
  // Temporarily disable scrolling
  const originalScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  
  // Store current scroll position
  const currentScrollY = window.scrollY;
  
  const clientEmailInput = document.getElementById('client-email');
  const email = clientEmailInput.value.trim();
  const inquiryType = button.getAttribute('data-inquiry');

  console.log('📧 Email value:', email);
  
  // Validate email first
  if (!validateEmail(email)) {
    // Focus on email input and show error
    clientEmailInput.focus();
    showNotification('Please enter a valid email address', 'error');
    return;
  }

  // Add loading state to button
  button.classList.add('loading');
  button.disabled = true;

  // Send email inquiry
  sendEmailInquiry(email, inquiryType)
    .then(() => {
      // Success
      const buttonText = button.querySelector('span').textContent;
      showNotification(`Email inquiry sent for ${buttonText}!`, 'success');
      
      // Optional: Clear email input after successful send
      // clientEmailInput.value = '';
    })
    .catch(error => {
      console.error('Email sending error:', error);
      showNotification('Failed to send inquiry. Please try again.', 'error');
    })
    .finally(() => {
      // Remove loading state
      button.classList.remove('loading');
      button.disabled = false;
      
      // Restore scroll position and behavior
      setTimeout(() => {
        window.scrollTo(0, currentScrollY);
        document.documentElement.style.scrollBehavior = originalScrollBehavior;
      }, 100);
    });
}

async function sendEmailInquiry(email, inquiryType) {
  try {
    console.log('📨 Preparing to send email inquiry...');
    
    // Prepare email content
    const subject = encodeURIComponent(inquiryType);
    const body = encodeURIComponent(
      `Hello Rovyn Team,\n\n` +
      `I am interested in ${inquiryType.toLowerCase()}.\n\n` +
      `Please contact me at: ${email}\n\n` +
      `Thank you,\n` +
      `Sent from Rovyn Website Contact Form`
    );

    const mailtoLink = `mailto:contact@rovyntechsystems.com?subject=${subject}&body=${body}`;
    console.log('📬 Mailto link:', mailtoLink);
    
    // TEMPORARILY DISABLED - just show success for testing
    console.log('🚀 Email sending temporarily disabled for testing');
    console.log('📬 Would send to: contact@rovyntechsystems.com');
    console.log('📝 Subject:', inquiryType);
    console.log('📬 From:', email);
    
    // TODO: Re-enable email client opening once scrolling is fixed
    // window.open(mailtoLink, '_self');
    
    // Simulate successful send after a brief delay
    return new Promise(resolve => {
      setTimeout(() => resolve(), 500);
    });

  } catch (error) {
    console.error('Email preparation error:', error);
    throw error;
  }
}

function validateEmail(email) {
  const clientEmailInput = document.getElementById('client-email');
  
  // If empty, just remove all classes (no red color)
  if (!email) {
    clientEmailInput.classList.remove('invalid', 'valid');
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(email);
  
  if (isValid) {
    clientEmailInput.classList.remove('invalid');
    clientEmailInput.classList.add('valid');
  } else {
    clientEmailInput.classList.add('invalid');
    clientEmailInput.classList.remove('valid');
  }
  
  return isValid;
}

function showNotification(message, type = 'success') {
  const notificationToast = document.getElementById('notification-toast');
  const notificationMessage = document.getElementById('notification-message');
  const notificationIcon = notificationToast.querySelector('.notification-icon');
  
  // Update message
  notificationMessage.textContent = message;
  
  // Update icon and colors based on type
  if (type === 'error') {
    notificationToast.style.backgroundColor = '#ef4444';
    notificationToast.style.color = '#ffffff';
    notificationIcon.setAttribute('data-lucide', 'x-circle');
  } else {
    notificationToast.style.backgroundColor = 'var(--color-secondary)';
    notificationToast.style.color = 'var(--color-primary)';
    notificationIcon.setAttribute('data-lucide', 'check-circle');
  }
  
  // Re-initialize Lucide icons to update the icon
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  
  // Show notification
  notificationToast.classList.add('show');
  
  // Auto-hide after 4 seconds
  setTimeout(() => {
    notificationToast.classList.remove('show');
  }, 4000);
}

// Add loading state CSS for buttons (injected via JavaScript)
function addLoadingStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .contact-btn.loading {
      position: relative;
      pointer-events: none;
      opacity: 0.7;
    }
    
    .contact-btn.loading::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid currentColor;
      border-radius: 50%;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      animation: contactBtnSpin 1s linear infinite;
    }
    
    @keyframes contactBtnSpin {
      to {
        transform: translateY(-50%) rotate(360deg);
      }
    }
    
    .email-input.invalid {
      border-color: #ef4444 !important;
      box-shadow: 4px 4px 0px rgba(239, 68, 68, 0.3) !important;
    }
    
    .email-input.valid {
      border-color: var(--color-secondary) !important;
      box-shadow: 4px 4px 0px var(--color-secondary) !important;
    }
  `;
  document.head.appendChild(style);
}

// Initialize loading styles
addLoadingStyles();

console.log('✅ Enhanced Contact module loaded');