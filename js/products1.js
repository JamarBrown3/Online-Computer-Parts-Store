// Student Name: Jamar Brown

// Student ID: 23778313


// Setting up the navbar for all my links in an array of objects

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

var products1 = [
    {
        id: 1, product_name: "1200W Power Supply", desc: "A 1200W power supply is a high-wattage component for a PC, designed to power demanding systems with multiple high-end components like top-tier GPUs and CPUs. These PSUs are often ATX 3.0 or ATX 3.1 compliant, feature high efficiency ratings like 80 Plus Platinum, and include native connectors for new graphics cards. Key features often include a fully modular design for easier cable management, quiet cooling solutions, and robust protection circuits for stable power delivery.",
        price: 600, old_price: 300, img: "1200W_Power_Supply.webp"
    },
    {
        id: 2, product_name: "1050W Power Supply", desc: "A 1050W power supply unit (PSU) is a computer component that provides up to 1050 watts of electricity to run a PC, often featuring high efficiency ratings like 80 Plus Gold or Platinum, and support for modern standards like ATX 3.0 and PCIe 5.0 for next-generation GPUs. Key features include modular or non-modular cable designs, active PFC (Power Factor Correction), and various protection circuits to prevent damage. They are designed for high-performance computers with powerful CPUs and multiple graphics cards.",
        price: 520, old_price: 490, img: "1050W_Power_Supply.webp"
    },
    {
        id: 3, product_name: "900W Power Supply", desc: "A 900W power supply (PSU) is a device that converts AC power to a lower-voltage DC power for use in computers or other electronics, capable of delivering up to 900 watts of total power. Descriptions vary based on the type: a PC power supply is a compact ATX form factor unit, often with features like 80 Plus certification and modular cables for efficiency and organization, while a benchtop or server power supply is larger and may be variable, with a 1U form factor, or redundant for continuous operation.",
        price: 400, old_price: 370, img: "900W_Power_Supply.jpeg"
    },
    {
        id: 4, product_name: "850W Power Supply", desc: "An 850W power supply unit (PSU) provides a maximum of 850 watts of continuous power to a computer, making it suitable for high-performance gaming rigs and workstations. Key features typically include an 80 PLUS Gold certification for high energy efficiency (around 90%), an ATX form factor, and a cooling fan. Many modern 850W PSUs are fully modular for easier cable management and support newer standards like ATX 3.0 and PCIe 5.0 for compatibility with next-generation components.",
        price: 350, old_price: 330, img: "850W_Power_Supply.webp"
    },
    {
        id: 5, product_name: "700W Power Supply", desc: "A 700W power supply is a component for a desktop computer that provides a maximum of 700 watts of power. These power supplies are designed to be compatible with a wide range of components, from gaming systems to standard desktops, and typically feature a 120mm fan for cooling. Key features include voltage and overload protections (like OVP, UVP, OCP, OPP, SCP, and OTP), a choice of modular or non-modular cables, and an auto-ranging voltage switch that can handle 115V or 230V input.",
        price: 200, old_price: 150, img: "700W_Power_Supply.webp"
    },
    {
        id: 6, product_name: "650W Power Supply", desc: "A 650W power supply unit (PSU) is a computer component that provides a continuous 650 watts of power to a PC, making it suitable for most mid-to-high-end gaming systems. Key features often include various efficiency ratings (like 80 Plus Bronze or Gold), protection against over/under voltage and short circuits, and an integrated fan for cooling. Some models also have modular or semi-modular cables for better cable management and a compact form factor for easier installation.",
        price: 100, old_price: 70, img: "650W_Power_Supply.webp"
    },
    {
        id: 7, product_name: "5080 Graphics Card", desc: "The 5080 Graphics Card is a high-end GPU built on NVIDIA's Blackwell architecture that provides extreme performance for gaming and creative applications. It features 16GB of GDDR7 memory, advanced AI capabilities through 5th-gen Tensor Cores and DLSS 4, and 4th-gen Ray Tracing Cores for realistic lighting. Key specifications include support for up to 8K resolution, a standard boost clock around (2.6) GHz, and a power consumption of about 600 watts.",
        price: 800, old_price: 700, img: "5080_Graphics_Card.webp"
    },
    {
        id: 8, product_name: "5070 Graphics Card", desc: "The NVIDIA GeForce RTX 5070 is a graphics card based on the NVIDIA Blackwell architecture, featuring 12GB of GDDR7 memory, enhanced ray tracing and tensor cores, and support for technologies like DLSS 4 and NVIDIA Reflex. It includes advanced cooling solutions and provides a significant performance upgrade for gaming and creative tasks, with outputs supporting up to 8K resolution.",
        price: 670, old_price: 600, img: "5070_Graphics_Card.webp"
    },
    {
        id: 9, product_name: "5060 Graphics Card", desc: "The NVIDIA RTX 5060 is a graphics card based on the Blackwell architecture, featuring 3840 CUDA cores, 8GB of GDDR7 memory, and support for technologies like DLSS 4 and Ray Tracing. It is designed for 1080p gaming, offers a Total Graphics Power of 145W, and has a recommended system power of 550W. Its specifications include a base clock of 2.28 GHz, a boost clock of 2.50 GHz, and connectivity options such as 3x DisplayPort 2.1b and 1x HDMI 2.1b.",
        price: 560, old_price: 500, img: "5060_Graphics_Card.webp"
    },
    {
        id: 10, product_name: "4080 Graphics Card", desc: "The NVIDIA GeForce RTX 4080 is a high-end desktop graphics card built on the Ada Lovelace architecture, featuring 16GB of GDDR6X memory. It's designed for enthusiasts who need high performance for gaming and creative applications, delivering strong ray tracing and AI capabilities through 76 RT cores and 304 Tensor cores. The card is suitable for 4K gaming and features 9,728 CUDA cores, with a recommended power supply of 750 watts.",
        price: 480, old_price: 440, img: "4080_Graphics_Card.webp"
    },
    {
        id: 11, product_name: "4070 Graphics Card", desc: "The NVIDIA GeForce RTX 4070 is a graphics card based on the Ada Lovelace architecture that provides strong 1440p gaming performance and is also capable at 4K, excelling particularly with AI-powered features like DLSS 3. Key specifications include 5888 CUDA cores, 12GB of GDDR6X memory on a 192-bit bus, and a 200W power draw. It offers features like real-time ray tracing, NVIDIA Reflex for lower latency, and is efficient, consuming significantly less power than the previous generation 3070 Ti.",
        price: 370, old_price: 330, img: "4070_Graphics_Card.webp"
    },
    {
        id: 12, product_name: "4060 Graphics Card", desc: "The GeForce RTX 4060 is a performance-segment graphics card from NVIDIA, based on the Ada Lovelace architecture, featuring 3072 CUDA cores and 8GB of GDDR6 memory. It is designed for 1080p and 1440p gaming, supporting modern features like ray tracing and NVIDIA's DLSS 3 for enhanced performance and visuals. This card connects via a PCIe 4.0 interface, has a boost clock of up to 2460 MHz, and includes 1x HDMI 2.1 and 3x DisplayPort 1.4a outputs.",
        price: 270, old_price: 190, img: "4060_Graphics_Card.webp"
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

// End of addToCart function


// Start of the for loop for the container links


// This is the beggining of my window load function to automatacailly start everything


function init_links() {
    var y = ""; // setting the y to be blank
    // Making the links for the javascript pages

    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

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
    document.getElementById("javascript_links").innerHTML = y;

    // End of for loop function for Links 


    // This is the start of the for loop for the divs container for products
    divs_container = "";
    for (var i = 0; i < products1.length; i++) {
        divs_container += `
                    <div class="card">
                        <h4 class="center"><b>${products1[i].product_name}</b></h4>
                        <img src="images/${products1[i].img}" alt="${products1[i].product_name}">
            <div class="container">
                <p>${products1[i].desc}<br><br>
                Price: $${products1[i].old_price} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp<del> <span class="greyText"> Old Price: $${products1[i].price} </span> </del> </p>
                <input class="button1 add-cart" type="button" value="Add to Cart"
                data-id="${products1[i].id}"
                data-name="${products1[i].product_name}"
                data-price="${products1[i].old_price}"
                data-image="${products1[i].img}">
                <br>
            </div>
        </div>`;
    }

    // End of for loop

    // Get the document value from products 4 to pop up on my html page

    // To pull the data from divs container only the name, price of the current
    // product and as well as the image.

    document.getElementById("products1").innerHTML = divs_container;


    // Used document.querySelectorAll to select all buttons
    var cartButtons = document.querySelectorAll('.add-cart');

    // Start of for loop for the cartButtons
    for (var i = 0; i < cartButtons.length; i++) {
        var buttons = cartButtons[i];
        buttons.addEventListener('click', function () {
            // I will be using this to make sure it java grabs the variables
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
window.addEventListener("load",init_links);