// ========================================
// ENGEL & VÖLKERS REDESIGN - JAVASCRIPT
// Based on Norman's Action Cycle Principles
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🏠 Engel & Völkers Enhanced Interface Loaded');

    // ========================================
    // SEARCH BUILDER FUNCTIONALITY
    // ========================================

    const propertyTypeInput = document.getElementById('propertyType');
    const locationInput = document.getElementById('location');
    const lifestyleInput = document.getElementById('lifestyle');
    const searchButton = document.getElementById('searchButton');
    const buttonText = document.getElementById('buttonText');

    // Dropdowns
    const propertyDropdown = document.getElementById('propertyDropdown');
    const locationDropdown = document.getElementById('locationDropdown');
    const lifestyleDropdown = document.getElementById('lifestyleDropdown');

    // Store selected values
    let selectedValues = {
        propertyType: '',
        location: '',
        lifestyle: ''
    };

    // Location data with lifestyle-specific suggestions
    const locationData = {
        'aspen': [
            { name: 'Aspen, CO', subtitle: '(Ski Properties)', lifestyle: 'skiing' },
            { name: 'Aspen, CO', subtitle: '(Mountain Views)', lifestyle: 'mountain' },
            { name: 'Aspen, CO', subtitle: '(Downtown/Nightlife)', lifestyle: 'city' }
        ],
        'vail': [
            { name: 'Vail, CO', subtitle: '(Ski-in/Ski-out)', lifestyle: 'skiing' },
            { name: 'Vail, CO', subtitle: '(Village Living)', lifestyle: 'city' },
            { name: 'Vail, CO', subtitle: '(Mountain Estates)', lifestyle: 'privacy' }
        ],
        'miami': [
            { name: 'Miami Beach, FL', subtitle: '(Oceanfront)', lifestyle: 'beachfront' },
            { name: 'Miami, FL', subtitle: '(Downtown)', lifestyle: 'city' },
            { name: 'Miami, FL', subtitle: '(Luxury Condos)', lifestyle: 'city' }
        ],
        'napa': [
            { name: 'Napa Valley, CA', subtitle: '(Vineyard Estates)', lifestyle: 'vineyard' },
            { name: 'Napa, CA', subtitle: '(Wine Country)', lifestyle: 'vineyard' },
            { name: 'Napa, CA', subtitle: '(Rural Privacy)', lifestyle: 'privacy' }
        ],
        'malibu': [
            { name: 'Malibu, CA', subtitle: '(Beachfront)', lifestyle: 'beachfront' },
            { name: 'Malibu, CA', subtitle: '(Ocean Views)', lifestyle: 'beachfront' },
            { name: 'Malibu, CA', subtitle: '(Private Estates)', lifestyle: 'privacy' }
        ],
        'scottsdale': [
            { name: 'Scottsdale, AZ', subtitle: '(Golf Communities)', lifestyle: 'golf' },
            { name: 'Scottsdale, AZ', subtitle: '(Desert Living)', lifestyle: 'privacy' },
            { name: 'Scottsdale, AZ', subtitle: '(Equestrian Estates)', lifestyle: 'equestrian' }
        ]
    };

    // ========================================
    // DROPDOWN MANAGEMENT
    // ========================================

    function showDropdown(dropdown) {
        hideAllDropdowns();
        dropdown.classList.add('active');
    }

    function hideAllDropdowns() {
        document.querySelectorAll('.dropdown').forEach(dd => {
            dd.classList.remove('active');
        });
    }

    function populateLocationDropdown(query) {
        locationDropdown.innerHTML = '';

        // Search through location data
        const results = [];
        for (const [key, locations] of Object.entries(locationData)) {
            if (key.includes(query.toLowerCase()) ||
                locations.some(loc => loc.name.toLowerCase().includes(query.toLowerCase()))) {
                results.push(...locations);
            }
        }

        // If no specific results, show popular locations
        if (results.length === 0 && query.length === 0) {
            const popularLocations = [
                ...locationData.aspen,
                ...locationData.miami,
                ...locationData.napa
            ];
            results.push(...popularLocations.slice(0, 6));
        }

        // Create dropdown items
        results.forEach(location => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.innerHTML = `
                <span><strong>${location.name}</strong> ${location.subtitle}</span>
            `;
            item.addEventListener('click', () => {
                locationInput.value = location.name;
                selectedValues.location = location.name;
                selectedValues.lifestyle = selectedValues.lifestyle || location.lifestyle;
                hideAllDropdowns();
                updateSearchButton();
            });
            locationDropdown.appendChild(item);
        });

        if (results.length > 0) {
            showDropdown(locationDropdown);
        }
    }

    // ========================================
    // INPUT EVENT LISTENERS
    // ========================================

    if (propertyTypeInput) {
        propertyTypeInput.addEventListener('focus', () => {
            showDropdown(propertyDropdown);
        });

        propertyTypeInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const items = propertyDropdown.querySelectorAll('.dropdown-item');

            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query) ? 'flex' : 'none';
            });

            showDropdown(propertyDropdown);
        });
    }

    if (locationInput) {
        locationInput.addEventListener('focus', () => {
            populateLocationDropdown(locationInput.value);
        });

        locationInput.addEventListener('input', (e) => {
            populateLocationDropdown(e.target.value);
        });
    }

    if (lifestyleInput) {
        lifestyleInput.addEventListener('focus', () => {
            showDropdown(lifestyleDropdown);
        });

        lifestyleInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const items = lifestyleDropdown.querySelectorAll('.dropdown-item');

            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query) ? 'flex' : 'none';
            });

            showDropdown(lifestyleDropdown);
        });
    }

    // ========================================
    // DROPDOWN ITEM SELECTION
    // ========================================

    // Property Type Selection
    if (propertyDropdown) {
        propertyDropdown.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                const value = item.getAttribute('data-value');
                const text = item.textContent.trim();
                propertyTypeInput.value = text;
                selectedValues.propertyType = value;
                hideAllDropdowns();
                updateSearchButton();
            });
        });
    }

    // Lifestyle Selection
    if (lifestyleDropdown) {
        lifestyleDropdown.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                const value = item.getAttribute('data-value');
                const text = item.querySelector('span:last-child').textContent.trim();
                lifestyleInput.value = text;
                selectedValues.lifestyle = value;
                hideAllDropdowns();
                updateSearchButton();
            });
        });
    }

    // ========================================
    // DYNAMIC SEARCH BUTTON UPDATE
    // This is a key part of bridging the Gulf of Execution
    // ========================================

    function updateSearchButton() {
        if (!buttonText) return;

        const hasProperty = selectedValues.propertyType !== '';
        const hasLocation = selectedValues.location !== '';
        const hasLifestyle = selectedValues.lifestyle !== '';

        let newText = 'Start Your Search';

        if (hasLifestyle && hasLocation) {
            // Most specific: "Find Ski Homes in Aspen"
            const lifestyleMap = {
                'skiing': 'Ski',
                'beachfront': 'Beachfront',
                'golf': 'Golf',
                'city': 'Urban',
                'vineyard': 'Vineyard',
                'equestrian': 'Equestrian',
                'privacy': 'Private'
            };

            const lifestyleText = lifestyleMap[selectedValues.lifestyle] || '';
            const locationShort = selectedValues.location.split(',')[0];

            if (hasProperty) {
                newText = `Find ${lifestyleText} ${propertyTypeInput.value} in ${locationShort}`;
            } else {
                newText = `Find ${lifestyleText} Properties in ${locationShort}`;
            }
        } else if (hasLocation) {
            // Medium specific: "Search in Aspen"
            const locationShort = selectedValues.location.split(',')[0];
            newText = `Search Properties in ${locationShort}`;
        } else if (hasLifestyle) {
            // Low specific: "Find Ski Properties"
            const lifestyleMap = {
                'skiing': 'Ski Properties',
                'beachfront': 'Beachfront Homes',
                'golf': 'Golf Estates',
                'city': 'Urban Properties',
                'vineyard': 'Vineyard Estates',
                'equestrian': 'Equestrian Properties',
                'privacy': 'Private Retreats'
            };
            newText = `Find ${lifestyleMap[selectedValues.lifestyle]}`;
        }

        // Animate the button text change
        buttonText.style.opacity = '0';
        setTimeout(() => {
            buttonText.textContent = newText;
            buttonText.style.opacity = '1';
        }, 150);

        // Add visual feedback when form is complete
        if (hasProperty && hasLocation && hasLifestyle) {
            searchButton.style.background = 'linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-light) 100%)';
        } else {
            searchButton.style.background = 'linear-gradient(135deg, var(--primary-navy) 0%, #2d4a6f 100%)';
        }
    }

    // ========================================
    // QUICK LIFESTYLE CHIPS
    // ========================================

    const lifestyleChips = document.querySelectorAll('.chip[data-lifestyle]');
    lifestyleChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const lifestyle = chip.getAttribute('data-lifestyle');

            // Update the lifestyle input
            if (lifestyleInput) {
                const lifestyleItem = lifestyleDropdown.querySelector(`[data-value="${lifestyle}"]`);
                if (lifestyleItem) {
                    lifestyleItem.click();
                }
            }

            // Scroll to search builder
            document.querySelector('.search-builder').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        });
    });

    // ========================================
    // CATEGORY CARDS
    // ========================================

    const categoryCards = document.querySelectorAll('.category-card[data-lifestyle]');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const lifestyle = card.getAttribute('data-lifestyle');

            // Pre-fill the search and navigate
            if (lifestyleInput) {
                const lifestyleItem = lifestyleDropdown.querySelector(`[data-value="${lifestyle}"]`);
                if (lifestyleItem) {
                    lifestyleItem.click();
                }
            }

            // In a real app, this would navigate to results
            // For demo purposes, we'll scroll to the search
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // ========================================
    // SEARCH BUTTON SUBMIT
    // ========================================

    if (searchButton) {
        searchButton.addEventListener('click', (e) => {
            e.preventDefault();

            // Validate that at least location or lifestyle is selected
            if (!selectedValues.location && !selectedValues.lifestyle) {
                alert('Please select at least a location or lifestyle preference to search.');
                return;
            }

            // In a real application, this would submit the search
            // For this demo, navigate to results page
            console.log('Search submitted with:', selectedValues);

            // Navigate to results page
            window.location.href = 'results.html';
        });
    }

    // ========================================
    // CLOSE DROPDOWNS ON OUTSIDE CLICK
    // ========================================

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-input-wrapper')) {
            hideAllDropdowns();
        }
    });

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================

    const navbar = document.querySelector('.navbar');
    if (navbar && !navbar.classList.contains('navbar-solid')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(26, 43, 74, 0.98)';
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'transparent';
                navbar.style.backdropFilter = 'none';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // ========================================
    // PROPERTY CARD INTERACTIONS (Results Page)
    // ========================================

    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            // Toggle favorite
            if (btn.textContent === '♡') {
                btn.textContent = '♥';
                btn.style.color = '#c9a961';
            } else {
                btn.textContent = '♡';
                btn.style.color = '';
            }
        });
    });

    // ========================================
    // MAP PIN INTERACTIONS
    // ========================================

    const mapPins = document.querySelectorAll('.map-pin');
    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const propertyId = pin.getAttribute('data-property');

            // Remove active class from all pins
            mapPins.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pin
            pin.classList.add('active');

            // Highlight corresponding property card
            const propertyCards = document.querySelectorAll('.property-card');
            propertyCards.forEach(card => {
                card.style.outline = 'none';
            });

            // In a real app, would scroll to and highlight the property
            console.log('Map pin clicked for property:', propertyId);
        });
    });

    // ========================================
    // MATCH SCORE ANIMATIONS (Property Detail)
    // ========================================

    const scoreItems = document.querySelectorAll('.score-item');

    // Animate score bars when they come into view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const scoreObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const scoreFills = entry.target.querySelectorAll('.score-fill');
                scoreFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 100);
                });
                scoreObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    scoreItems.forEach(item => {
        scoreObserver.observe(item);
    });

    // ========================================
    // CONTACT FORM (Property Detail)
    // ========================================

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // In a real app, this would submit the form
            alert('Thank you for your interest! A luxury property advisor will contact you shortly.');
            contactForm.reset();
        });
    }

    // ========================================
    // PROPERTY ACTION BUTTONS
    // ========================================

    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const text = btn.textContent.trim();

            if (text.includes('Download')) {
                console.log('Download brochure clicked');
                alert('Brochure download would start here');
            } else if (text.includes('Share')) {
                console.log('Share property clicked');
                if (navigator.share) {
                    navigator.share({
                        title: document.title,
                        url: window.location.href
                    });
                } else {
                    alert('Share functionality would appear here');
                }
            } else if (text.includes('Save')) {
                console.log('Save to favorites clicked');
                btn.innerHTML = btn.innerHTML.replace('Save', 'Saved');
                btn.style.borderColor = 'var(--primary-gold)';
                btn.style.background = 'var(--background-light)';
            }
        });
    });

    // ========================================
    // GALLERY INTERACTIONS
    // ========================================

    const viewAllPhotosBtn = document.querySelector('.view-all-photos');
    if (viewAllPhotosBtn) {
        viewAllPhotosBtn.addEventListener('click', () => {
            alert('Photo gallery lightbox would open here');
        });
    }

    const galleryThumbs = document.querySelectorAll('.gallery-thumb');
    const galleryMain = document.querySelector('.gallery-main');

    galleryThumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            if (galleryMain) {
                const bgImage = thumb.style.backgroundImage;
                galleryMain.style.backgroundImage = bgImage;
            }
        });
    });

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========================================
    // CONSOLE MESSAGE
    // ========================================

    console.log('%c✨ Norman\'s Action Cycle Implementation ✨', 'color: #c9a961; font-size: 16px; font-weight: bold;');
    console.log('%cGulf of Execution:', 'color: #1a2b4a; font-weight: bold;');
    console.log('  ✓ Unified Input (Sentence Builder)');
    console.log('  ✓ Smart Suggestions (Lifestyle-aware locations)');
    console.log('  ✓ Dynamic Feedback (Button text changes)');
    console.log('%cGulf of Evaluation:', 'color: #1a2b4a; font-weight: bold;');
    console.log('  ✓ Contextual Headers (Ski Properties in Aspen)');
    console.log('  ✓ Match Reason Tags (Why properties appear)');
    console.log('  ✓ Lifestyle Match Dashboard (Score breakdown)');
});
