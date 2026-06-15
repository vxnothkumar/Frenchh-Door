import re
import os

filepath = r"d:\cfeandbakes\index.html"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Define section boundaries based on comments
# We will use regex to find sections
sections = {
    'home': r'(<!-- Hero Section -->.*?)<!-- Special Menu Section -->',
    'menu': r'(<!-- Special Menu Section -->.*?)<!-- Featured Products Showcase -->',
    'featured': r'(<!-- Featured Products Showcase -->.*?)<!-- About Us Combined Section -->',
    'about': r'(<!-- About Us Combined Section -->.*?)<!-- Testimonials Section -->',
    'reviews': r'(<!-- Testimonials Section -->.*?)<!-- Reservation Form Section -->',
    'reservation': r'(<!-- Reservation Form Section -->.*?)<!-- Contact & Map Section -->',
    'contact': r'(<!-- Contact & Map Section -->.*?)<!-- Footer -->'
}

extracted = {}
for key, pattern in sections.items():
    match = re.search(pattern, content, re.DOTALL)
    if match:
        extracted[key] = match.group(1)
    else:
        print(f"Failed to find {key}")

# Get top (everything before Hero Section)
top_match = re.search(r'(.*?)<!-- Hero Section -->', content, re.DOTALL)
top = top_match.group(1)

# Get bottom (everything from Footer to end)
bottom_match = re.search(r'(<!-- Footer -->.*)', content, re.DOTALL)
bottom = bottom_match.group(1)

# Update navbar in `top`
new_nav = """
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
"""
top = re.sub(r'<ul class="nav-menu" id="navMenu">.*?</ul>', new_nav.strip(), top, flags=re.DOTALL)

# Update footer links in `bottom`
new_footer_links1 = """
                    <ul>
                        <li><a href="about.html">Our Legacy</a></li>
                        <li><a href="menu.html">Menu Canvas</a></li>
                        <li><a href="featured.html">Featured Selection</a></li>
                    </ul>
"""
bottom = re.sub(r'<ul>\s*<li><a href="#about">Our Legacy</a></li>.*?</ul>', new_footer_links1.strip(), bottom, flags=re.DOTALL)

new_footer_links2 = """
                    <ul>
                        <li><a href="reservation.html">Book Table</a></li>
                        <li><a href="reservation.html">Private Occasions</a></li>
                        <li><a href="about.html">Chemistry & Quality</a></li>
                        <li><a href="reviews.html">Guest Whispers</a></li>
                    </ul>
"""
bottom = re.sub(r'<ul>\s*<li><a href="#reservation">Book Table</a></li>.*?</ul>', new_footer_links2.strip(), bottom, flags=re.DOTALL)


def make_active(top_html, page_name):
    # simple replacement to add 'active' class to the current page
    return top_html.replace(f'href="{page_name}.html" class="nav-link"', f'href="{page_name}.html" class="nav-link active"')

pages = {
    'index': ['home'],
    'menu': ['menu'],
    'featured': ['featured'],
    'about': ['about'],
    'reviews': ['reviews'],
    'reservation': ['reservation'],
    'contact': ['contact']
}

for page, sections_list in pages.items():
    page_content = make_active(top, page)
    for sec in sections_list:
        page_content += extracted[sec]
    page_content += bottom
    
    with open(os.path.join(r"d:\cfeandbakes", f"{page}.html"), 'w', encoding='utf-8') as f:
        f.write(page_content)
        
print("Successfully generated all pages.")
