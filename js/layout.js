// Shared header and footer: edit here and every page updates
const headerHTML = `
<div class="top">
    <div class="marquee">
        <div class="marquee-group">
            <span>Welcome to Jovian Rodents Farm</span>
            <span>Quality Rodents Available</span>
            <span>Live &amp; Frozen</span>
            <span>Transport Available</span>
            <a href="tel:+917305553729"><i class="bi bi-telephone-fill"></i> +91 73055 53729</a>
            <a href="https://wa.me/917305553729?text=Hello"><i class="bi bi-whatsapp"></i> WhatsApp 73055 53729</a>
            <a href="mailto:jovianrodentsfarm@gmail.com"><i class="bi bi-envelope-fill"></i> jovianrodentsfarm@gmail.com</a>
        </div>
    </div>
</div>
<header><a class="brand" href="index.html">
    <img src="images/logo.jpg" alt="">
    <span><b>JOVIAN RODENTS FARM</b><small>QUALITY • CARE • RELIABILITY</small></span>
</a><button id="menu"
            aria-label="Menu" aria-expanded="false"><i class="bi bi-list"></i></button>
        <nav><a href="index.html">Home</a><a href="live-animals.html">Live Animal</a><a
                href="frozen-animals.html">Frozen Animal</a><a href="about.html">About Us</a><a
                href="gallery.html">Gallery</a><a href="contact.html">Contact</a></nav>
    </header>`;

const footerHTML = `
<footer>
        <div class="wrap cols">
            <div><img src="images/logo.jpg" alt="Jovian Rodents Farm">
                <p>Live and frozen feeder rodents and selected small animals. Quality, care and reliability.</p>
                <div class="social"><a aria-label="WhatsApp" href="https://wa.me/917305553729?text=Hello"><i
                            class="bi bi-whatsapp"></i></a><a aria-label="Facebook"
                        href="https://www.facebook.com/share/1Hp8fqGbNi/"><i class="bi bi-facebook"></i></a></div>
            </div>
            <div>
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="live-animals.html">Live Animal</a></li>
                    <li><a href="frozen-animals.html">Frozen Animal</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="gallery.html">Gallery</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>
            <div>
                <h4>Terms &amp; Conditions</h4>
                <ul>
                    <li><a href="terms-of-use.html">Terms of Use</a></li>
                    <li><a href="privacy-policy.html">Privacy Policy</a></li>
                    <li><a href="order-policy.html">Order &amp; Cancellation Policy</a></li>
                    <li><a href="transport-policy.html">Transport &amp; Delivery Policy</a></li>
                    <li><a href="animal-care-policy.html">Animal Care &amp; Health Disclaimer</a></li>
                </ul>
            </div>
            <div>
                <h4>Contact</h4>
                <ul>
                    <li><i class="bi bi-telephone-fill"></i> <a href="tel:+917305553729">+91 73055 53729</a></li>
                    <li><i class="bi bi-envelope-fill"></i> <a
                            href="mailto:jovianrodentsfarm@gmail.com">jovianrodentsfarm@gmail.com</a></li>
                    <li><i class="bi bi-globe"></i> www.jovianrodentsfarm.com</li>
                </ul>
            </div>
        </div>
        <div class="copy">
            <div class="wrap"><span>© 2026 Jovian Rodents Farm. All Rights Reserved.</span><span>Made with ❤️ by <a
                        href="https://e2o.world/">E2o Tech</a></span></div>
        </div>
    </footer><a class="fab" aria-label="WhatsApp" href="https://wa.me/917305553729?text=Hello"><i
            class="bi bi-whatsapp"></i></a>`;

document.getElementById('site-header').outerHTML = headerHTML;
document.getElementById('site-footer').outerHTML = footerHTML;

// highlight the current page in the menu
const page = (location.pathname.split('/').pop() || 'index').replace('.html', '');
document.querySelectorAll('header nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href').replace('.html', '') === page));

// duplicate the announcement text for a seamless scroll
const group = document.querySelector('.marquee-group');
const copy = group.cloneNode(true);
copy.setAttribute('aria-hidden', 'true');
copy.querySelectorAll('a').forEach(a => a.tabIndex = -1);
group.after(copy);
