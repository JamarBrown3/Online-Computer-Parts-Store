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
var products3 = [
    {
        id: 25, product_name: "AMD Ryzen Ultra Series", desc: "The AMD Ryzen processor delivers outstanding power and speed, built for gamers and creators who demand high performance. With advanced multi-core technology, it crushes heavy tasks with ease.",
        price: 500, old_price: 680, img: "cpu6.jpeg"
    },
    {
        id: 26, product_name: "AMD Ryzen Performance Series", desc: "This AMD Ryzen model offers reliable performance with efficient multi-core processing, making it great for everyday use, light gaming, and productive work. While it's not as powerful as higher-end Ryzen chips, it still delivers smooth and responsive performance where it counts. It's a strong and balanced option for users who want speed without heavy power demands.",
        price: 450, old_price: 470, img: "cpu4.jpg"
    },
    {
        id: 27, product_name: "Intel Core Streamline Edition", desc: "This Intel processor delivers solid performance for daily computing, light gaming, and multitasking. It isn't as powerful as high-end AMD Ryzen models, but it still offers smooth operation and dependable speed for most users. A great choice for efficient, everyday performance without the high power cost.",
        price: 380, old_price: 400, img: "cpu1.webp"
    },
    {
        id: 28, product_name: "Intel Core Essential Series", desc: "This Intel GPU provides dependable basic performance for everyday tasks such as web browsing, streaming, and standard office work. It's not designed for heavy gaming or demanding creative workloads, but it runs smoothly and efficiently for casual use. A practical and lightweight option for users who need reliability without high power requirements.",
        price: 270, old_price: 340, img: "cpu5.avif"
    },
    {
        id: 29, product_name: "Intel Core Basic Series", desc: "The Intel Core Basic Series is designed for everyday computing, offering smooth performance for web browsing, streaming, and school or work tasks. It's not built for heavy gaming or advanced workloads, but it handles daily use reliably and efficiently. A great choice for users who just need a dependable, easy-to-use system.",
        price: 150, old_price: 200, img: "cpu3.jpeg"
    },
    {
        id: 30, product_name: "Intel Core Access Series", desc: "The Intel Core Entry Series provides the essentials for basic computing needs such as browsing the internet, checking email, and using simple applications. It's not intended for gaming or demanding tasks, but it delivers steady and reliable performance for everyday use. A practical choice for users who need a functional and affordable system.",
        price: 100, old_price: 70, img: "cpu2.jpg"
    },
    {
        id: 31, product_name: "UltraMax CMOS Battery", desc: "The UltraMax CMOS Battery delivers long-lasting, stable power to keep system settings and BIOS memory secure. Designed for reliability and durability, it ensures your devices stay configured and ready to go. This product is sold in a pack of 12, making it a cost-effective choice for repairs, builds, and replacements.",
        price: 140, old_price: 170, img: "cmos_battery2.jpeg"
    },
    {
        id: 32, product_name: "PowerPlus CMOS Battery", desc: "The PowerPlus CMOS Battery provides dependable power to maintain BIOS settings and real-time system functions. It offers solid longevity and performance, making it a reliable choice for everyday builds and maintenance. This product comes in a pack of 12, giving you convenience and value for multiple devices or repairs.",
        price: 115, old_price: 125, img: "cmos_battery4.jpeg"
    },
    {
        id: 33, product_name: "CoreValue CMOS Battery", desc: "The CoreValue CMOS Battery provides the essential power needed to maintain BIOS memory and system settings. It's designed for basic reliability, making it a practical choice for simple repairs and standard builds. Sold in a pack of 12, it offers budget-friendly convenience for everyday use.",
        price: 70, old_price: 100, img: "cmos_battery3.jpeg"
    },
    {
        id: 34, product_name: "BaseGrade CMOS Battery", desc: "The BasicLine CMOS Battery offers simple, reliable performance for maintaining essential BIOS memory and system settings. It's best suited for older systems or light-use devices where high power isn't required. Sold in a pack of 12, it provides an affordable option for basic replacements and general upkeep.",
        price: 45, old_price: 58, img: "cmos_battery1.webp"
    },
    {
        id: 35, product_name: "SimpleCore CMOS Battery", desc: "The EcoCore CMOS Battery provides basic power to keep BIOS settings and system memory running in everyday devices. Ideal for light-use systems or simple replacements, it offers dependable functionality at an affordable price. Sold in a pack of 12, it's a convenient and cost-effective option for bulk use or maintenance.",
        price: 25, old_price: 36, img: "cmos_battery6.jpeg"
    },
    {
        id: 36, product_name: "BudgetLine CMOS Battery", desc: "The ValueCore CMOS Battery offers essential power for maintaining BIOS settings and system memory in basic devices. Perfect for minimal-use systems or simple replacements, it provides reliable performance at a budget-friendly price. Sold in a pack of 12, it's an easy and affordable choice for bulk maintenance or everyday needs.",
        price: 12, old_price: 18, img: "cmos_battery5.jpg"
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
        { id: Math.random().toString(36).substr(2, 9), 
          name: name, price: price, image: image, quantity: 1 };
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

    // Need to get the file name of the files
    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    // Start of the function for links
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

    // End of for loop function with links

    // This will return the javascript links
    document.getElementById("javascript_links").innerHTML = y;

    // This is the start of the for loop for the divs container for products
    divs_container = "";
    for (var i = 0; i < products3.length; i++) {
        divs_container += `
                    <div class="card">
                        <h4 class="center"><b>${products3[i].product_name}</b></h4>
                        <img src="images/${products3[i].img}" alt="${products3[i].product_name}">
            <div class="container">
                <p>${products3[i].desc}<br><br>
                Price: $${products3[i].price} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp<del> <span class="greyText"> Old Price: $${products3[i].old_price} </span> </del> </p>
                <input class="button1 add-cart" type="button" value="Add to Cart"
                data-id="${products3[i].id}"
                data-name="${products3[i].product_name}"
                data-price="${products3[i].old_price}"
                data-image="${products3[i].img}">
                <br>
            </div>
        </div>`;
    }

    // End of for loop
    // Get the document value from products 4 to pop up on my html page

    // To pull the data from divs container only the name, price of the current
    // product and as well as the image.

    document.getElementById("products3").innerHTML = divs_container;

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