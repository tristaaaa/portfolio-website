// Change tab name to current section every 1000ms
setInterval(()=> {
        const activeLink = document.querySelector('#mainNavbar div ul li a.active');
        if (activeLink == null) {
            document.title = "TJDH's Portfolio";
        } 
        else {
            document.title = "TJDH's Portfolio | " + activeLink.textContent;
        }
    }
, 1000);

// Keep --nav-h at the closed navbar height (brand + py-3 32px + 1px border), so opening the mobile menu doesn't resize the hero
const brand = document.querySelector<HTMLElement>('nav.navbar .navbar-brand')!;
new ResizeObserver(() => document.documentElement.style.setProperty('--nav-h', `${brand.offsetHeight + 33}px`)).observe(brand);
