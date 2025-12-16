// Student Name: Jamar Brown

// Student ID: 23778313


// Setting up the navbar for all my links in an object

var navbar = [
    { href: "index.html", text: "Index Page" },
    { href: "about.html", text: "About Us" },
    { href: "contact.html", text: "Contact" },
    { href: "products1.html", text: "Products 1" },
    { href: "products2.html", text: "Products 2" },
    { href: "products3.html", text: "Products 3" },
    { href: "products4.html", text: "Products 4" },
    { href: "cart.html", text: '<i class="fa fa-shopping-cart"></i> Shopping Cart'}
];



// Loading an array of products for my index page
var index_prod = [
    {
        id: 1, product_name: "Power Supplies", desc: "A 1200W power supply is a high-wattage component for a PC, designed to power demanding systems with multiple high-end components like top-tier GPUs and CPUs. These PSUs are often ATX 3.0 or ATX 3.1 compliant, feature high efficiency ratings like 80 Plus Platinum, and include native connectors for new graphics cards. Key features often include a fully modular design for easier cable management, quiet cooling solutions, and robust protection circuits for stable power delivery.",
        price: 600, old_price: 300, img: "1200W_Power_Supply.webp"
    },
    {
        id: 7, product_name: "Graphics Cards", desc: "The 5080 Graphics Card is a high-end GPU built on NVIDIA's Blackwell architecture that provides extreme performance for gaming and creative applications. It features 16GB of GDDR7 memory, advanced AI capabilities through 5th-gen Tensor Cores and DLSS 4, and 4th-gen Ray Tracing Cores for realistic lighting. Key specifications include support for up to 8K resolution, a standard boost clock around (2.6) GHz, and a power consumption of about 600 watts.",
        price: 800, old_price: 700, img: "5080_Graphics_Card.webp"
    },
    {
        id: 13, product_name: "Water Coolers", desc: "ASUS water coolers are all-in-one liquid CPU coolers that combine high-performance cooling with customizable aesthetics. They feature a closed-loop design with a pump and radiator, pre-installed fans, and are available in different series like ROG (Republic of Gamers) and Prime, each with unique features such as Asetek pumps, ARGB lighting, and built-in LCD screens for system monitoring. Key selling points include quiet operation, high airflow from optimized fans, and enhanced durability with features like braided tubing and improved cold plates.",
        price: 500, old_price: 700, img: "Asus_water_cooler.webp"
    },
    {
        id: 19, product_name: "Mother-Boards", desc: "The Asus White Wifi Strix Motherboard is a premium ATX platform featuring a stunning pure white aesthetic with silver accents, designed for high-end gaming and content creation builds. Built with robust power delivery systems and comprehensive cooling solutions, this board supports the latest processors and DDR5 memory with optimized overclocking capabilities. Key features include built-in WiFi 6E, PCIe 5.0 slots, multiple M.2 heatsinks, and Aura Sync RGB lighting for seamless system integration. Perfect for builders creating showcase-quality white-themed rigs that demand both exceptional performance and breathtaking visuals.",
        price: 700, old_price: 800, img: "Asus_white_wifi_strix_motherboard.webp"
    },
    {
        id: 25, product_name: "CPU'S", desc: "The AMD Ryzen processor delivers outstanding power and speed, built for gamers and creators who demand high performance. With advanced multi-core technology, it crushes heavy tasks with ease.",
        price: 500, old_price: 680, img: "cpu6.jpeg"
    },
    {
        id: 31, product_name: "CMOS Batteries", desc: "The UltraMax CMOS Battery delivers long-lasting, stable power to keep system settings and BIOS memory secure. Designed for reliability and durability, it ensures your devices stay configured and ready to go. This product is sold in a pack of 12, making it a cost-effective choice for repairs, builds, and replacements.",
        price: 140, old_price: 170, img: "cmos_battery2.jpeg"
    },
    {
        id: 37, product_name: "Computer Cases", desc: "Level up your setup with this Limited Edition Pikachu Gaming Case, designed for fans who want style and performance in one. Featuring vibrant Pikachu-themed artwork and a durable, high-quality construction, it keeps your components cool while standing out on any desk. Perfect for gamers and collectors alike, this case combines functionality with iconic Pokémon flair.",
        price: 1200, old_price: 5000, img: "Limited_edition_Pikachu_Case.webp"
    },

];




// Begging of my window onload function for the index products

function init_index() {

    var y = ""; // setting the y to be blank
    // Making the links for the javascript pages

    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    // Start of for loop for the links of my page
    for (var i = 0; i < navbar.length; i++) {
        // make a javascript loop that will loop throught the entire  navbar
        var navFileName = navbar[i].href.split('/').pop();

        // If statement if the file name is on a certain page than it will create an active link if false then put regular link
        if (fileName === navFileName) {


            y += `<a  class="nav-button active" href="${navbar[i].href}">
            ${navbar[i].text}</a>
    `;
        } else {
            y += `<a class="nav-button" href="${navbar[i].href}">${navbar[i].text}</a>
    `;
        }

    }
    // End of for loop for javascript link
    
    document.getElementById("javascript_links").innerHTML = y;


    // Start of for loop for my index products
    index_container = "";
    for (i = 0; i < index_prod.length; i++) {
    index_container += `
             <div class="card">
                        <h4 class="center"><b>${index_prod[i].product_name}</b></h4>
                        <img src="images/${index_prod[i].img}" alt="${index_prod[i].product_name}">
            <div class="container">
                <p>${index_prod[i].desc}<br><br>
                Price: $${index_prod[i].old_price} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp<del> <span class="greyText"> Old Price: $${index_prod[i].price} </span> </del> </p>
                </div>
            </div>`;



}

// End of my for loop for index products

// This sill put the java script links on index_products
    document.getElementById("index_products").innerHTML = index_container
    }

// End of init function 

// Created an addEventListener for my main functions
window.addEventListener("load", init_index);
