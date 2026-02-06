// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!validateContactForm(formData)) {
            showMessage('Please fill in all fields correctly.', 'error');
            return;
        }
        
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        try {
            // Simulate form submission (replace with actual API call)
            await simulateFormSubmission(formData);
            
            // Show success message
            showMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
        } catch (error) {
            // Show error message
            showMessage('Oops! Something went wrong. Please try again.', 'error');
        } finally {
            // Reset button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
        }
    });
}

// ===== FORM VALIDATION =====
function validateContactForm(data) {
    // Check if all fields are filled
    if (!data.name || !data.email || !data.subject || !data.message) {
        return false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Validate message length
    if (data.message.length < 10) {
        showMessage('Message must be at least 10 characters long.', 'error');
        return false;
    }
    
    return true;
}

// ===== SHOW MESSAGE =====
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// ===== SIMULATE FORM SUBMISSION =====
function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // Log form data (in production, this would be sent to a server)
            console.log('Form submitted with data:', data);
            
            // Simulate success (90% success rate)
            if (Math.random() > 0.1) {
                resolve();
            } else {
                reject(new Error('Submission failed'));
            }
        }, 1500);
    });
}

// ===== REAL-TIME VALIDATION =====
const setupRealTimeValidation = () => {
    const emailInput = document.getElementById('email');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    
    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            const email = emailInput.value;
            if (email && !validateEmail(email)) {
                emailInput.style.borderColor = '#ef4444';
                showFieldError(emailInput, 'Please enter a valid email');
            } else {
                emailInput.style.borderColor = '';
                hideFieldError(emailInput);
            }
        });
    }
    
    if (nameInput) {
        nameInput.addEventListener('blur', () => {
            if (nameInput.value.length < 2) {
                nameInput.style.borderColor = '#ef4444';
                showFieldError(nameInput, 'Name must be at least 2 characters');
            } else {
                nameInput.style.borderColor = '';
                hideFieldError(nameInput);
            }
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', () => {
            if (messageInput.value.length < 10) {
                messageInput.style.borderColor = '#ef4444';
                showFieldError(messageInput, 'Message must be at least 10 characters');
            } else {
                messageInput.style.borderColor = '';
                hideFieldError(messageInput);
            }
        });
        
        // Character counter
        const charCounter = document.createElement('small');
        charCounter.style.cssText = 'color: #6b7280; font-size: 0.875rem; display: block; margin-top: 5px;';
        messageInput.parentElement.appendChild(charCounter);
        
        messageInput.addEventListener('input', () => {
            const length = messageInput.value.length;
            charCounter.textContent = `${length} characters`;
            
            if (length >= 10) {
                charCounter.style.color = '#10b981';
            } else {
                charCounter.style.color = '#6b7280';
            }
        });
    }
};

// ===== HELPER FUNCTIONS =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFieldError(field, message) {
    let error = field.parentElement.querySelector('.field-error');
    if (!error) {
        error = document.createElement('small');
        error.className = 'field-error';
        error.style.cssText = 'color: #ef4444; font-size: 0.875rem; display: block; margin-top: 5px;';
        field.parentElement.appendChild(error);
    }
    error.textContent = message;
}

function hideFieldError(field) {
    const error = field.parentElement.querySelector('.field-error');
    if (error) {
        error.remove();
    }
}

// Initialize real-time validation
setupRealTimeValidation();

// ===== COPY EMAIL TO CLIPBOARD =====
const setupCopyEmail = () => {
    const emailElements = document.querySelectorAll('.contact-text p');
    
    emailElements.forEach(element => {
        const text = element.textContent.trim();
        if (text.includes('@')) {
            element.style.cursor = 'pointer';
            element.title = 'Click to copy';
            
            element.addEventListener('click', () => {
                navigator.clipboard.writeText(text).then(() => {
                    // Show copied message
                    const originalText = element.textContent;
                    element.textContent = '✓ Copied!';
                    element.style.color = '#10b981';
                    
                    setTimeout(() => {
                        element.textContent = originalText;
                        element.style.color = '';
                    }, 2000);
                });
            });
        }
    });
};

setupCopyEmail();

// ===== FORM FIELD ANIMATIONS =====
const setupFormAnimations = () => {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
};

// Initialize form animations on page load
document.addEventListener('DOMContentLoaded', setupFormAnimations);

// ===== AUTO-RESIZE TEXTAREA =====
const setupAutoResize = () => {
    const textarea = document.getElementById('message');
    
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }
};

setupAutoResize();

// ===== FORM ANALYTICS (Optional) =====
const trackFormInteraction = () => {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    let formStarted = false;
    
    form.addEventListener('input', () => {
        if (!formStarted) {
            console.log('User started filling the form');
            formStarted = true;
        }
    });
    
    form.addEventListener('submit', () => {
        console.log('Form submitted successfully');
    });
};

trackFormInteraction();

// ===== PREVENT SPAM SUBMISSIONS =====
let lastSubmissionTime = 0;
const SUBMISSION_COOLDOWN = 5000; // 5 seconds

contactForm?.addEventListener('submit', (e) => {
    const now = Date.now();
    if (now - lastSubmissionTime < SUBMISSION_COOLDOWN) {
        e.preventDefault();
        showMessage('Please wait a moment before submitting again.', 'error');
        return false;
    }
    lastSubmissionTime = now;
});

// ===== HONEYPOT FIELD (Spam Protection) =====
const addHoneypot = () => {
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.style.cssText = 'position: absolute; left: -9999px; width: 1px; height: 1px;';
    honeypot.tabIndex = -1;
    honeypot.autoComplete = 'off';
    
    if (contactForm) {
        contactForm.appendChild(honeypot);
        
        // Check honeypot on submit
        contactForm.addEventListener('submit', (e) => {
            if (honeypot.value !== '') {
                e.preventDefault();
                console.log('Spam detected');
                return false;
            }
        });
    }
};

addHoneypot();
