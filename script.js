document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================
       1. Modern Premium Preloader
       ========================================== */
    const preloader = document.getElementById('preloader');
    const percentText = document.querySelector('.preloader-percentage');
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('fade-out');
                if (typeof startTypingEffect === 'function') {
                    startTypingEffect();
                }
            }, 500);
        }
        percentText.textContent = `${progress}%`;
    }, 80);
    /* ==========================================
       2. Sticky Header & Scroll Progress
       ========================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        // Progress Bar
        scrollProgress.style.width = `${scrollPercent}%`;
        // Sticky Navbar
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav-link on scroll
        updateActiveNavLink();
    });
    /* ==========================================
       3. Mobile Navigation Menu Toggle
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    /* ==========================================
       4. Theme Switcher (Dark/Light Mode)
       ========================================== */
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);
    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
    /* ==========================================
       5. Currency Switcher
       ========================================== */
    const exchangeRates = {
        USD: 1,
        EUR: 0.92,
        GBP: 0.79,
        INR: 83.12,
        JPY: 149.23
    };
    const currencySymbols = {
        USD: '$',
        EUR: '€',
        GBP: '£',
        INR: '₹',
        JPY: '¥'
    };
    const currencySelector = document.getElementById('currencySelector');
    const priceElements = document.querySelectorAll('[data-price]');
    
    function convertPrice(usdPrice, targetCurrency) {
        const rate = exchangeRates[targetCurrency] || 1;
        const converted = usdPrice * rate;
        const symbol = currencySymbols[targetCurrency] || '$';
        const decimals = targetCurrency === 'JPY' ? 0 : 2;
        return `${symbol}${converted.toFixed(decimals)}`;
    }
    
    function updateAllPrices() {
        const selectedCurrency = currencySelector.value;
        priceElements.forEach(el => {
            const usdPrice = parseFloat(el.getAttribute('data-price'));
            el.textContent = convertPrice(usdPrice, selectedCurrency);
        });
        localStorage.setItem('currency', selectedCurrency);
        if (typeof renderCart === 'function') {
            renderCart();
        }
    }
    
    const savedCurrency = localStorage.getItem('currency') || 'USD';
    currencySelector.value = savedCurrency;
    updateAllPrices();
    currencySelector.addEventListener('change', updateAllPrices);
    /* ==========================================
       6. Hero Typing Effect
       ========================================== */
    const words = ["Artisan Flavors", "Royal Elegance", "Delicious Memories", "Luxury Taste"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpan = document.getElementById('typingText');
    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = 150;
        if (isDeleting) {
            typeSpeed /= 2; // Deleting is faster
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at the end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }
    function startTypingEffect() {
        if(typingSpan) type();
    }
    /* ==========================================
       7. Scroll Reveal (IntersectionObserver)
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after revealing to prevent repeating
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });
    revealElements.forEach(el => revealObserver.observe(el));
    /* ==========================================
       8. Animated Counters (Stats)
       ========================================== */
    const counterElements = document.querySelectorAll('.stat-num');
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-val'));
                animateCounter(target, finalValue);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.8 });
    counterElements.forEach(el => counterObserver.observe(el));
    function animateCounter(element, targetValue) {
        let currentValue = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / targetValue), 15);
        
        const counterInterval = setInterval(() => {
            const increment = Math.ceil(targetValue / (duration / stepTime));
            currentValue += increment;
            
            if (currentValue >= targetValue) {
                element.textContent = targetValue.toLocaleString();
                clearInterval(counterInterval);
            } else {
                element.textContent = currentValue.toLocaleString();
            }
        }, stepTime);
    }
    /* ==========================================
     * 8. Navigation Active Links Update
       ========================================== */
    const sections = document.querySelectorAll('header, section');
    
    function updateActiveNavLink() {
        // Disabled because pages are split and active state is statically assigned.
    }
    /* ==========================================
       10. Shopping Cart Logic & UI Controls
       ========================================== */
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        pointer-events: none;
    `;
    document.body.appendChild(toastContainer);

    function showToast(itemName) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            background: linear-gradient(135deg, var(--accent, #c8a96e), #a07840);
            color: #fff;
            padding: 14px 28px;
            border-radius: 50px;
            font-family: 'Outfit', sans-serif;
            font-size: 0.95rem;
            font-weight: 500;
            letter-spacing: 0.02em;
            box-shadow: 0 8px 30px rgba(0,0,0,0.35);
            opacity: 0;
            transform: translateY(20px) scale(0.95);
            transition: opacity 0.35s ease, transform 0.35s ease;
            pointer-events: none;
            white-space: nowrap;
            max-width: 90vw;
            text-align: center;
        `;
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right:8px;"></i><strong>${itemName}</strong> added to cart!`;
        toastContainer.appendChild(toast);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0) scale(1)';
            });
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px) scale(0.95)';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // Cart Elements
    const cartDrawer = document.getElementById('cartDrawer');
    const cartToggle = document.getElementById('cartToggle');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const contactCartOpenBtn = document.getElementById('contactCartOpenBtn');

    function openCart() {
        if (cartDrawer) {
            cartDrawer.classList.add('active');
            document.body.classList.add('cart-open');
        }
    }

    function closeCart() {
        if (cartDrawer) {
            cartDrawer.classList.remove('active');
            document.body.classList.remove('cart-open');
        }
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (contactCartOpenBtn) contactCartOpenBtn.addEventListener('click', openCart);

    // Cart State Management
    let cart = JSON.parse(localStorage.getItem('french_door_cart')) || [];

    function saveCart() {
        localStorage.setItem('french_door_cart', JSON.stringify(cart));
        updateCartBadge();
    }

    function updateCartBadge() {
        const badge = document.querySelector('#cartToggle .cart-count');
        if (badge) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
            
            badge.classList.add('bump');
            setTimeout(() => badge.classList.remove('bump'), 300);
        }
    }

    function addToCart(itemName, priceUsd, imgUrl) {
        const existingItem = cart.find(item => item.name === itemName);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: itemName,
                priceUsd: priceUsd,
                image: imgUrl,
                quantity: 1
            });
        }
        saveCart();
        renderCart();
        showToast(itemName);
        openCart();
    }

    // Define renderCart globally within DOMContentLoaded scope
    window.renderCart = function() {
        const itemsList = document.getElementById('cartItemsList');
        const totalValueEl = document.getElementById('cartTotalValue');
        
        if (!itemsList) return;

        if (cart.length === 0) {
            itemsList.innerHTML = `
                <div class="cart-empty-message">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
            if (totalValueEl) {
                const currentCurrency = currencySelector ? currencySelector.value : 'USD';
                totalValueEl.textContent = convertPrice(0, currentCurrency);
            }
            return;
        }

        itemsList.innerHTML = '';
        const currentCurrency = currencySelector ? currencySelector.value : 'USD';

        cart.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            
            const convertedPrice = convertPrice(item.priceUsd, currentCurrency);

            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">${convertedPrice}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn minus-btn" data-index="${index}"><i class="fa-solid fa-minus"></i></button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="quantity-btn plus-btn" data-index="${index}"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${index}" aria-label="Remove item">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;

            itemsList.appendChild(itemElement);
        });

        const totalUsd = cart.reduce((sum, item) => sum + (item.priceUsd * item.quantity), 0);
        if (totalValueEl) {
            totalValueEl.textContent = convertPrice(totalUsd, currentCurrency);
        }

        // Event listeners for quantity and delete buttons
        const minusBtns = itemsList.querySelectorAll('.minus-btn');
        const plusBtns = itemsList.querySelectorAll('.plus-btn');
        const removeBtns = itemsList.querySelectorAll('.cart-item-remove');

        minusBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity -= 1;
                } else {
                    cart.splice(idx, 1);
                }
                saveCart();
                renderCart();
            });
        });

        plusBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart[idx].quantity += 1;
                saveCart();
                renderCart();
            });
        });

        removeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                saveCart();
                renderCart();
            });
        });
    };

    // Checkout Flow
    function showCheckoutSuccess() {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            background: #fff;
            color: #333;
            padding: 20px 25px;
            border-radius: 12px;
            font-family: 'Outfit', sans-serif;
            font-size: 0.95rem;
            font-weight: 500;
            box-shadow: 0 15px 35px rgba(0,0,0,0.2);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 15px;
            opacity: 0;
            transform: translateX(50px);
            transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            border-left: 5px solid #28a745;
        `;
        
        notif.innerHTML = `
            <div style="background: #28a745; color: white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;">
                <i class="fa-solid fa-check"></i>
            </div>
            <div>
                <strong style="display: block; font-size: 1.05rem; margin-bottom: 4px; color: #111;">Success</strong>
                Item Reserved Successfully! Please proceed to reserve your table
            </div>
            <button style="background: none; border: none; font-size: 20px; cursor: pointer; color: #999; margin-left: 10px; padding: 0;">&times;</button>
        `;
        
        document.body.appendChild(notif);
        
        const closeBtn = notif.querySelector('button');
        
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                notif.style.opacity = '1';
                notif.style.transform = 'translateX(0)';
            });
        });
        
        let removed = false;
        const removeNotif = () => {
            if (removed) return;
            removed = true;
            notif.style.opacity = '0';
            notif.style.transform = 'translateX(50px)';
            setTimeout(() => {
                notif.remove();
                window.location.href = 'reservation.html';
            }, 400);
        };
        
        closeBtn.addEventListener('click', removeNotif);
        setTimeout(removeNotif, 4000);
    }

    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            
            cart = [];
            saveCart();
            renderCart();
            closeCart();
            
            showCheckoutSuccess();
        });
    }

    // Add to Cart Buttons Click Handler
    const orderButtons = document.querySelectorAll('.menu-order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.menu-item-card');
            if (!card) return;
            
            const itemName = card.querySelector('.menu-item-name')?.textContent?.trim() || 'Item';
            const priceElement = card.querySelector('.menu-item-price');
            const usdPrice = priceElement ? parseFloat(priceElement.getAttribute('data-price')) : 0.00;
            const imgUrl = card.querySelector('.menu-item-img')?.getAttribute('src') || '';

            btn.classList.add('btn-clicked');
            btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Added!';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Add to Cart <i class="fa-solid fa-plus"></i>';
                btn.disabled = false;
                btn.classList.remove('btn-clicked');
            }, 2000);

            addToCart(itemName, usdPrice, imgUrl);
        });
    });

    // Featured Section "Add to Cart" buttons
    const featuredOrderBtns = document.querySelectorAll('.featured-order-btn');
    featuredOrderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName  = btn.getAttribute('data-name');
            const priceUsd  = parseFloat(btn.getAttribute('data-price'));
            const imgUrl    = btn.getAttribute('data-img');

            // Visual feedback
            btn.classList.add('btn-clicked');
            btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Added!';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add to Cart';
                btn.disabled = false;
                btn.classList.remove('btn-clicked');
            }, 2000);

            addToCart(itemName, priceUsd, imgUrl);
        });
    });

    // Initialize cart states on load
    updateCartBadge();
    window.renderCart();


    /* ==========================================
       9. Menu Dynamic Tab Filter
       ========================================== */
    const tabButtons = document.querySelectorAll('.menu-tab-btn');
    const menuItems = document.querySelectorAll('.menu-item-card');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Add fade animation exit
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (category === 'all' || itemCategory === category) {
                        item.classList.remove('hidden-category');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hidden-category');
                    }
                }, 300);
            });
        });
    });
/* ==========================================
       11. Auto-sliding Testimonials Slider
       ========================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonials-dots .dot');
    let currentSlide = 0;
    let slideTimer;
    function showSlide(index) {
        if (slides.length === 0) return;
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        currentSlide = index;
        if (slides[currentSlide]) slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }
    function nextSlide() {
        if (slides.length === 0) return;
        const nextIdx = (currentSlide + 1) % slides.length;
        showSlide(nextIdx);
    }
    function startSlideShow() {
        slideTimer = setInterval(nextSlide, 5000); // Shift every 5s
    }
    function resetSlideShow() {
        clearInterval(slideTimer);
        startSlideShow();
    }
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            resetSlideShow();
        });
    });
    // Pause on slider hover
    const sliderContainer = document.querySelector('.testimonials-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideTimer));
        sliderContainer.addEventListener('mouseleave', startSlideShow);
    }
    if (slides.length > 0) startSlideShow();
    /* ==========================================
       12. Reservation Form Validation & Feedback
       ========================================== */
    const resForm = document.getElementById('reservationForm');
    const submitBtn = document.getElementById('resSubmitBtn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const btnSpinner = submitBtn ? submitBtn.querySelector('.btn-spinner') : null;
    
    // Inputs
    const inputName = document.getElementById('resName');
    const inputEmail = document.getElementById('resEmail');
    const inputPhone = document.getElementById('resPhone');
    const inputGuests = document.getElementById('resGuests');
    const inputDate = document.getElementById('resDate');
    const inputTime = document.getElementById('resTime');
    
    // Success Modal elements
    const successModal = document.getElementById('successModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalValName = document.getElementById('modalValName');
    const modalValDate = document.getElementById('modalValDate');
    // Validation Functions
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }
    function validatePhone(phone) {
        // Allow digits, spaces, parentheses, hyphens, and optional +
        const re = /^\+?[0-9\s\-()]{7,20}$/;
        return re.test(phone);
    }
    function checkInput(input, condition, errorId) {
        const formGroup = input.closest('.form-group');
        if (condition) {
            formGroup.classList.remove('invalid');
            return true;
        } else {
            formGroup.classList.add('invalid');
            return false;
        }
    }
    // Live validation feedback on blur
    if (inputName) inputName.addEventListener('blur', () => checkInput(inputName, inputName.value.trim() !== '', 'nameError'));
    if (inputEmail) inputEmail.addEventListener('blur', () => checkInput(inputEmail, validateEmail(inputEmail.value), 'emailError'));
    if (inputPhone) inputPhone.addEventListener('blur', () => checkInput(inputPhone, validatePhone(inputPhone.value), 'phoneError'));
    if (inputGuests) inputGuests.addEventListener('change', () => checkInput(inputGuests, inputGuests.value !== '', 'guestsError'));
    if (inputDate) inputDate.addEventListener('change', () => checkInput(inputDate, inputDate.value !== '', 'dateError'));
    if (inputTime) inputTime.addEventListener('change', () => checkInput(inputTime, inputTime.value !== '', 'timeError'));
    // Prevent past dates
    const today = new Date().toISOString().split('T')[0];
    if (inputDate) inputDate.setAttribute('min', today);
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Perform full validation check
        const isNameValid = checkInput(inputName, inputName.value.trim() !== '', 'nameError');
        const isEmailValid = checkInput(inputEmail, validateEmail(inputEmail.value), 'emailError');
        const isPhoneValid = checkInput(inputPhone, validatePhone(inputPhone.value), 'phoneError');
        const isGuestsValid = checkInput(inputGuests, inputGuests.value !== '', 'guestsError');
        const isDateValid = checkInput(inputDate, inputDate.value !== '', 'dateError');
        const isTimeValid = checkInput(inputTime, inputTime.value !== '', 'timeError');
        if (isNameValid && isEmailValid && isPhoneValid && isGuestsValid && isDateValid && isTimeValid) {
            // Trigger spinner
            btnText.classList.add('hidden');
            btnSpinner.classList.remove('hidden');
            submitBtn.setAttribute('disabled', 'true');
            // Simulate server network latency
            setTimeout(() => {
                // Populate success modal
                modalValName.textContent = inputName.value;
                
                const selectedTimeOption = inputTime.options[inputTime.selectedIndex].text;
                modalValDate.textContent = `${inputDate.value} during ${selectedTimeOption}`;
                
                // Generate Unique Reservation ID
                const randomId = Math.random().toString(36).substring(2, 8).toUpperCase();
                const modalValRef = document.getElementById('modalValRef');
                if(modalValRef) {
                    modalValRef.textContent = `FD-${randomId}`;
                }

                // Reset Spinner
                btnText.classList.remove('hidden');
                btnSpinner.classList.add('hidden');
                submitBtn.removeAttribute('disabled');
                
                // Show modal
                successModal.classList.add('active');
                
                // Reset Form
                resForm.reset();
                document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));

            }, 1800);
        }
        });
    }
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
            window.location.href = 'menu.html';
        });
    }
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }
    /* ==========================================
       13. Newsletter Form Handling
       ========================================== */
    const newsForm = document.getElementById('newsletterForm');
    const newsEmail = document.getElementById('newsEmail');
    const newsStatus = document.getElementById('newsStatus');
    if (newsForm) {
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsEmail.value.trim();
            if (validateEmail(email)) {
                newsStatus.textContent = "Subscribing...";
                newsStatus.className = "news-status success";
                
                setTimeout(() => {
                    newsStatus.textContent = "Thank you for subscribing to French Door!";
                    newsEmail.value = "";
                    setTimeout(() => {
                        newsStatus.textContent = "";
                    }, 4000);
                }, 1000);
            } else {
                newsStatus.textContent = "Please enter a valid email address.";
                newsStatus.className = "news-status error";
            }
        });
    }
});
