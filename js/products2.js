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

// Setting up my products in an array of objects
var products2 = [
    {
        id: 13, product_name: "Asus Water Cooler", desc: "ASUS water coolers are all-in-one liquid CPU coolers that combine high-performance cooling with customizable aesthetics. They feature a closed-loop design with a pump and radiator, pre-installed fans, and are available in different series like ROG (Republic of Gamers) and Prime, each with unique features such as Asetek pumps, ARGB lighting, and built-in LCD screens for system monitoring. Key selling points include quiet operation, high airflow from optimized fans, and enhanced durability with features like braided tubing and improved cold plates.",
        price: 500, old_price: 700, img: "Asus_water_cooler.webp"
    },
    {
        id: 14, product_name: "iCue Titan Water Cooler", desc: "The CORSAIR iCUE LINK TITAN RX is a high-performance liquid CPU cooler with a 2.1 IPS LCD screen for displaying custom content, powered by the iCUE LINK system for streamlined connections. It features a three-phase pump, a precision cold plate, iCUE LINK RX RGB fans, and includes pre-applied XTM70 thermal paste for efficient cooling. The cooler offers wide compatibility with modern Intel and AMD sockets, support for PWM fan control, and customizable RGB lighting.",
        price: 440, old_price: 470, img: "iCue_titan_water_cooler.webp"
    },
    {
        id: 15, product_name: "Cooler Master", desc: "Cooler Master water coolers are all-in-one (AIO) liquid cooling systems that use a pump, radiator, and fans to efficiently cool a PC's CPU. They feature enhanced dual-chamber pumps for high flow rates, larger surface area radiators for better heat dissipation, and redesigned fans for improved performance and noise levels. Key components like the pump, fans, and tubing are optimized for performance and durability, with many models offering customizable RGB lighting.",
        price: 380, old_price: 400, img: "Cooler_Master.webp"
    },
    {
        id: 16, product_name: "Water Cooler 360", desc: "The Water Cooler 360 is a high-performance all-in-one (AIO) liquid CPU cooler featuring a 360mm radiator for extreme cooling capability. Designed for overclocked systems and high-end gaming rigs, this cooler utilizes three 120mm PWM fans and a copper cold plate for maximum heat dissipation. Key features include RGB lighting with software control, a quiet pump design, and compatibility with all major CPU sockets. Perfect for keeping your processor temperatures low during intense gaming sessions or heavy computational workloads.",
        price: 250, old_price: 320, img: "Water_cooler_360.webp"
    },
    {
        id: 17, product_name: "iCue Water Cooler", desc: "The iCue Water Cooler is a premium 240mm all-in-one liquid CPU cooler featuring dual 120mm RGB fans and vibrant addressable lighting. Designed for mid to high-end gaming systems, this cooler offers excellent thermal performance with its copper cold plate and efficient pump design. Key features include Corsair iCUE software integration for complete RGB customization, quiet PWM fan control, and easy installation across all major CPU sockets. Perfect for gamers who want both solid cooling performance and stunning visual aesthetics.",
        price: 150, old_price: 200, img: "iCue_water_cooler.webp"
    },
    {
        id: 18, product_name: "Hydro Water Cooler", desc: "The Hydro Water Cooler is an affordable all-in-one liquid CPU cooler that provides basic liquid cooling at an entry-level price. Featuring a simple 120mm radiator and fan combo, this cooler offers better thermal performance than stock air coolers without breaking the bank. Key features include easy installation, basic RGB lighting, and compatibility with most common CPU sockets. Perfect for budget builders looking to upgrade from factory coolers or add some visual flair to their first gaming PC build.",
        price: 100, old_price: 70, img: "Hydro_water_cooler.webp"
    },
    {
        id: 19, product_name: "Asus White Wifi Strix Mother board", desc: "The Asus White Wifi Strix Motherboard is a premium ATX platform featuring a stunning pure white aesthetic with silver accents, designed for high-end gaming and content creation builds. Built with robust power delivery systems and comprehensive cooling solutions, this board supports the latest processors and DDR5 memory with optimized overclocking capabilities. Key features include built-in WiFi 6E, PCIe 5.0 slots, multiple M.2 heatsinks, and Aura Sync RGB lighting for seamless system integration. Perfect for builders creating showcase-quality white-themed rigs that demand both exceptional performance and breathtaking visuals.",
        price: 700, old_price: 800, img: "Asus_white_wifi_strix_motherboard.webp"
    },
    {
        id: 20, product_name: "Gigabyte Mother Board", desc: "The Gigabyte Motherboard is a high-performance ATX platform that delivers exceptional power and reliability at a competitive price point. Featuring a sleek black PCB with reinforced PCIe and memory slots, this board offers robust power delivery for stable overclocking and support for the latest processors and DDR5 memory. Key features include dual M.2 slots with heatsinks, 2.5GbE LAN, WiFi 6 connectivity, and comprehensive cooling solutions. Perfect for builders who demand top-tier performance without the premium aesthetic markup.",
        price: 600, old_price: 650, img: "Gigabyte_motherboard.webp"
    },
    {
        id: 21, product_name: "Gigabyte Eagle Mother Board", desc: "The Gigabyte Eagle Motherboard is a reliable micro-ATX platform designed for budget-conscious builders who still demand quality performance. Featuring a straightforward black design with essential connectivity, this board provides solid power delivery for mainstream processors and DDR4 memory support. Key features include PCIe 4.0 support, multiple fan headers, basic audio codec, and Gigabyte's durable build quality. Perfect for entry-level gaming PCs, office builds, or as a cost-effective foundation for first-time system builders.",
        price: 500, old_price: 560, img: "Gigabyte_eagle_motherboard.webp"
    },
    {
        id: 22, product_name: "Gigabyte Aorous Mother Board", desc: "The Gigabyte AORUS Motherboard strikes the perfect balance between performance and affordability in the mid-range segment. Featuring an ATX form factor with subtle RGB accents, this board offers enhanced power delivery over entry-level models while maintaining accessible pricing. Key features include dual M.2 slots, 2.5GbE LAN, basic audio enhancement, and support for mid-tier processors and DDR4 memory. Ideal for gamers building a solid 1080p/1440p gaming rig who want reliable performance without pushing into premium territory.",
        price: 300, old_price: 480, img: "Gigabyte_aorous_motherboard.webp"
    },
    {
        id: 23, product_name: "MSI Gaming Mother Board", desc: "The MSI Gaming Motherboard is a budget-friendly ATX board that delivers essential gaming features without the premium cost. Featuring a dark PCB with red accents and basic RGB lighting, this board provides reliable performance for entry-level to mid-range gaming builds. Key features include support for mainstream processors, DDR4 memory compatibility, single M.2 slot, and Gigabit LAN. Perfect for first-time builders or budget gamers who want the MSI gaming brand experience at an accessible price point.",
        price: 330, old_price: 370, img: "MSI_gaming_motherboard.webp"
    },
    {
        id: 24, product_name: "Asus Strix Mother Board", desc: "The Asus Strix Motherboard is our most affordable gaming motherboard, offering the trusted Strix branding at an entry-level price point. Featuring a basic black design with subtle Strix accents, this micro-ATX board provides solid performance for budget gaming builds and everyday computing. Key features include essential connectivity options, basic audio codec, and support for mainstream processors and DDR4 memory. Perfect for first-time builders or students who want the Asus Strix reputation without stretching their budget.",
        price: 160, old_price: 240, img: "Asus_Strix_motherboard.webp"
    }
];

// I had call the function to add shoping cart items because window on load function
// works when page finishes loading this has to load first

// Function to add items to a shopping cart
function addToCart(name, price, image) {
    const cartItems =
        JSON.parse(localStorage.getItem('cartItems')) || [];
    let existingItem =
        cartItems.find(item => item.name === name);
    if (existingItem) {
        // If the item exists already on the shopping cart, 
        // the quantity is updated. If not the item will be added
        existingItem.quantity += 1;
    } else {
        const newItem =
        {
            id: Math.random().toString(36).substr(2, 9),
            name: name, price: price, image: image, quantity: 1
        };
        cartItems.push(newItem);
    }
    // Store the updated cart items in localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItems));

}

// End of the addToCart option


// This is the beggining of my window load function to automatacailly start everything


function init_links() {
    var y = ""; // setting the y to be blank
    // Making the links for the javascript pages

    // Need to get the name of files
    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    // Start of for loop for javascript links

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
    // End of for loop javascript links function

    // This will return javascript links
    document.getElementById("javascript_links").innerHTML = y;
   


    // This is the start of the for loop for the divs container for products
    divs_container = "";
    for (var i = 0; i < products2.length; i++) {
        divs_container += `
                    <div class="card">
                        <h4 class="center"><b>${products2[i].product_name}</b></h4>
                        <img src="images/${products2[i].img}" alt="${products2[i].product_name}">
            <div class="container">
                <p>${products2[i].desc}<br><br>
                Price: $${products2[i].price} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp<del> <span class="greyText"> Old Price: $${products2[i].old_price} </span> </del> </p>
                <input class="button1 add-cart" type="button" value="Add to Cart"
                data-id="${products2[i].id}"
                data-name="${products2[i].product_name}"
                data-price="${products2[i].old_price}"
                data-image="${products2[i].img}">
                <br>
            </div>
        </div>`;
    }

    // End of for loop
    // Get the document value from products 4 to pop up on my html page

    // To pull the data from divs container only the name, price of the current
    // product and as well as the image.

    document.getElementById("products2").innerHTML = divs_container;

    // Used document.querySelectorAll to select all buttons using a class that is in my button1
    var cartButtons = document.querySelectorAll('.add-cart');

    // Start of for loop for the cartButtons
    for (var i = 0; i < cartButtons.length; i++) {
        var buttons = cartButtons[i];

        buttons.addEventListener('click', function () {
            // I will be using this to make sure it javascript grabs the variables
            var id = this.dataset.id;
            var name = this.dataset.name;
            var price = parseFloat(this.dataset.price);
            var image = this.dataset.image;
            console.log(`Product ID: ${id}, Product Name: ${name}, Product Price: ${price}, Product Image: ${image}`)
            addToCart(name, price, image);
            alert(`You added: ${name} to the cart`)
            console.log(`You added ${name}`)
        })
    }
    // End of for loop for the carButtons
}

// End of Init function


// Created an addEventListener for my main functions
window.addEventListener("load", init_links);