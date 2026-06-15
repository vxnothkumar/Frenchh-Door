const fs = require('fs');
const path = require('path');

const filepath = path.join(__dirname, 'index.html');
const content = fs.readFileSync(filepath, 'utf8');

const sections = {
    'home': /(<!-- Hero Section -->.*?)<!-- Special Menu Section -->/s,
    'menu': /(<!-- Special Menu Section -->.*?)<!-- Featured Products Showcase -->/s,
    'featured': /(<!-- Featured Products Showcase -->.*?)<!-- About Us Combined Section -->/s,
    'about': /(<!-- About Us Combined Section -->.*?)<!-- Testimonials Section -->/s,
    'reviews': /(<!-- Testimonials Section -->.*?)<!-- Reservation Form Section -->/s,
    'reservation': /(<!-- Reservation Form Section -->.*?)<!-- Contact & Map Section -->/s,
    'contact': /(<!-- Contact & Map Section -->.*?)<!-- Footer -->/s
};

const extracted = {};
for (const [key, pattern] of Object.entries(sections)) {
    const match = content.match(pattern);
    if (match) {
        extracted[key] = match[1];
    } else {
        console.log(`Failed to find ${key}`);
    }
}

const topMatch = content.match(/(.*?)<!-- Hero Section -->/s);
let top = topMatch ? topMatch[1] : '';

const bottomMatch = content.match(/(<!-- Footer -->.*)/s);
let bottom = bottomMatch ? bottomMatch[1] : '';

// Update navbar in top
const newNav = `
            <ul class="nav-menu" id="navMenu">
                <li><a href="index.html" class="nav-link">Home</a></li>
                <li><a href="menu.html" class="nav-link">Menu</a></li>
                <li><a href="featured.html" class="nav-link">Featured</a></li>
                <li><a href="about.html" class="nav-link">About Us</a></li>
                <li><a href="reviews.html" class="nav-link">Reviews</a></li>
                <li><a href="contact.html" class="nav-link">Contact</a></li>
                <li class="nav-btn-wrapper">
                    <a href="reservation.html" class="nav-btn">Reserve a Table</a>
                </li>
            </ul>
`;
top = top.replace(/<ul class="nav-menu" id="navMenu">.*?<\/ul>/s, newNav.trim());

// Remove old active class from top
top = top.replace(/class="nav-link active"/g, 'class="nav-link"');

const newFooterLinks1 = `
                    <ul>
                        <li><a href="about.html">Our Legacy</a></li>
                        <li><a href="menu.html">Menu Canvas</a></li>
                        <li><a href="featured.html">Featured Selection</a></li>
                    </ul>
`;
bottom = bottom.replace(/<ul>\s*<li><a href="#about">Our Legacy<\/a><\/li>.*?<\/ul>/s, newFooterLinks1.trim());

const newFooterLinks2 = `
                    <ul>
                        <li><a href="reservation.html">Book Table</a></li>
                        <li><a href="reservation.html">Private Occasions</a></li>
                        <li><a href="about.html">Chemistry & Quality</a></li>
                        <li><a href="reviews.html">Guest Whispers</a></li>
                    </ul>
`;
bottom = bottom.replace(/<ul>\s*<li><a href="#reservation">Book Table<\/a><\/li>.*?<\/ul>/s, newFooterLinks2.trim());

function makeActive(topHtml, pageName) {
    return topHtml.replace(`href="${pageName}.html" class="nav-link"`, `href="${pageName}.html" class="nav-link active"`);
}

const pages = {
    'index': ['home'],
    'menu': ['menu'],
    'featured': ['featured'],
    'about': ['about'],
    'reviews': ['reviews'],
    'reservation': ['reservation'],
    'contact': ['contact']
};

for (const [page, sectionsList] of Object.entries(pages)) {
    let pageContent = makeActive(top, page);
    for (const sec of sectionsList) {
        pageContent += extracted[sec] || '';
    }
    pageContent += bottom;
    
    fs.writeFileSync(path.join(__dirname, `${page}.html`), pageContent, 'utf8');
}

console.log('Successfully generated all pages.');
