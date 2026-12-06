/* ================================================================
   JENNA'S GRAND LINE - JAVASCRIPT
   Plain JavaScript, no libraries or frameworks.
   Each numbered section controls one website feature.
   ================================================================ */

/* 1. MOBILE NAVIGATION MENU -------------------------------------- */
const menuButton = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

menuButton.addEventListener('click', function () {
    const isOpen = siteNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// Automatically close the menu after clicking a navigation link.
siteNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
    });
});

/* 2. PROJECT CATEGORY FILTERS ------------------------------------ */
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
const filterStatus = document.getElementById('filterStatus');

filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const category = button.dataset.filter;
        let visibleCount = 0;

        // Highlight the selected filter button.
        filterButtons.forEach(function (otherButton) {
            const selected = otherButton === button;
            otherButton.classList.toggle('active', selected);
            otherButton.setAttribute('aria-pressed', String(selected));
        });

        // Hide any project that does not match the selected category.
        projectCards.forEach(function (card) {
            const shouldShow = category === 'all' || card.dataset.category === category;
            card.hidden = !shouldShow;
            if (shouldShow) visibleCount++;
        });

        filterStatus.textContent = category === 'all'
            ? 'Showing all ' + visibleCount + ' projects'
            : 'Showing ' + visibleCount + ' projects';
    });
});

/* 3. IMAGE GALLERY / LIGHTBOX ------------------------------------ */
const imageButtons = Array.from(document.querySelectorAll('.open-image'));
const imageDialog = document.getElementById('imageDialog');
const dialogImage = document.getElementById('dialogImage');
const dialogTitle = document.getElementById('dialogTitle');
let selectedImageIndex = 0;
let lastImageButton = null;

// Show the selected project image at a larger size.
function displayImage(index) {
    selectedImageIndex = (index + imageButtons.length) % imageButtons.length;
    const button = imageButtons[selectedImageIndex];
    dialogImage.src = button.dataset.image;
    dialogImage.alt = button.querySelector('img').alt;
    dialogTitle.textContent = button.dataset.title;
}

imageButtons.forEach(function (button, index) {
    button.addEventListener('click', function () {
        lastImageButton = button;
        displayImage(index);
        imageDialog.showModal();
    });
});

// The X button and Escape key close the popup.
document.getElementById('dialogClose').addEventListener('click', function () {
    imageDialog.close();
});

// Browse between images without closing the popup.
document.getElementById('prevImage').addEventListener('click', function () {
    displayImage(selectedImageIndex - 1);
});
document.getElementById('nextImage').addEventListener('click', function () {
    displayImage(selectedImageIndex + 1);
});

imageDialog.addEventListener('click', function (event) {
    if (event.target === imageDialog) imageDialog.close();
});
imageDialog.addEventListener('close', function () {
    if (lastImageButton) lastImageButton.focus();
});

document.addEventListener('keydown', function (event) {
    if (!imageDialog.open) return;
    if (event.key === 'ArrowLeft') displayImage(selectedImageIndex - 1);
    if (event.key === 'ArrowRight') displayImage(selectedImageIndex + 1);
});

/* 4. ANIME VAULT INTERACTIVE WALKTHROUGH -------------------------- */
// Each screen has an image, a title, a description and navigation options.
// Edit this object to change the text or screenshots in the walkthrough.
const animeScreens = {
    home: {
        image: 'assets/figma-home.webp',
        label: '01 / 04 • HOME',
        title: 'Home',
        description: 'Start on the home screen to discover anime, open a featured show or visit your saved list.',
        buttons: [ ['Discover Anime →', 'discover'], ['My List →', 'list'], ['View Details →', 'details'] ]
    },
    discover: {
        image: 'assets/figma-discover.webp',
        label: '02 / 04 • DISCOVER',
        title: 'Discover Anime',
        description: 'Browse different anime, compare genres and select a show to learn more about it.',
        buttons: [ ['View Details →', 'details'], ['Back to Home →', 'home'] ]
    },
    details: {
        image: 'assets/figma-details.webp',
        label: '03 / 04 • DETAILS',
        title: 'Anime Details',
        description: 'Read about The Apothecary Diaries and move to the watchlist using Add to My List.',
        buttons: [ ['Add to My List →', 'list'], ['Back to Discover →', 'discover'] ]
    },
    list: {
        image: 'assets/figma-list.webp',
        label: '04 / 04 • MY LIST',
        title: 'My List',
        description: 'See saved anime and return to the discovery screen when you want to find another show.',
        buttons: [ ['Discover More Anime →', 'discover'], ['Home →', 'home'] ]
    }
};

const vaultImage = document.getElementById('vaultImage');
const vaultCount = document.getElementById('vaultCount');
const vaultHeading = document.getElementById('vaultHeading');
const vaultDescription = document.getElementById('vaultDescription');
const vaultActions = document.getElementById('vaultActions');
const vaultTabs = document.querySelectorAll('.vault-tab');

// Show one screen, and create buttons to simulate moving around the app.
function showAnimeScreen(screenName) {
    const screen = animeScreens[screenName];
    if (!screen) return;

    vaultImage.src = screen.image;
    vaultImage.alt = 'Anime Vault ' + screen.title + ' screen';
    vaultCount.textContent = screen.label;
    vaultHeading.textContent = screen.title;
    vaultDescription.textContent = screen.description;

    // Update the row of screen tabs.
    vaultTabs.forEach(function (tab) {
        const active = tab.dataset.screen === screenName;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
    });

    // Replace the navigation buttons for this screen.
    vaultActions.innerHTML = '';
    screen.buttons.forEach(function (buttonInfo, index) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = buttonInfo[0];
        if (index > 0) button.classList.add('secondary');
        button.addEventListener('click', function () {
            showAnimeScreen(buttonInfo[1]);
        });
        vaultActions.appendChild(button);
    });
}

vaultTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
        showAnimeScreen(tab.dataset.screen);
    });
});

// Start the demo on the Home screen when the website loads.
showAnimeScreen('home');

/* 5. AUDIO AND VIDEO ---------------------------------------------- */
// The audio player and video player are native HTML elements.
// No extra JavaScript is needed for playing, pausing or volume.

/* 6. BACK TO TOP ------------------------------------------------- */
// Scroll to the actual start of the page (not the sticky navigation bar).
// The HTML #top link also works if JavaScript is disabled.
const backToTopLink = document.querySelector('.footer-main a[href="#top"]');

if (backToTopLink) {
    backToTopLink.addEventListener('click', function (event) {
        event.preventDefault();
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
}
