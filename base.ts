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
