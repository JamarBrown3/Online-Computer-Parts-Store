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

// Setting up the var array for my products
var products4 = [
    {
        id: 37, product_name: "Limited Edition Pikachu Computer Case", desc: "Level up your setup with this Limited Edition Pikachu Gaming Case, designed for fans who want style and performance in one. Featuring vibrant Pikachu-themed artwork and a durable, high-quality construction, it keeps your components cool while standing out on any desk. Perfect for gamers and collectors alike, this case combines functionality with iconic Pokémon flair.",
        price: 1200, old_price: 5000, img: "Limited_edition_Pikachu_Case.webp"
    },
    {
        id: 38, product_name: "Dark Flash Computer Case", desc: "The DarkFlash Computer Case combines sleek design with superior airflow to keep your components cool under heavy workloads. Its modern aesthetics, tempered glass panels, and customizable RGB lighting make it perfect for gamers and PC enthusiasts. Built for performance and style, this case offers easy cable management and ample space for high-end components.",
        price: 900, old_price: 1000, img: "Darkflash_Computer_Case.avif"
    },
    {
        id: 39, product_name: "Keidiers Computer Case", desc: "The Kiedars Gaming Computer Case in vibrant orange combines bold style with high-performance design. It features optimized airflow, a spacious interior, and support for high-end components to keep your system cool and efficient. With tempered glass panels and customizable RGB lighting, this striking orange case makes your gaming setup stand out",
        price: 820, old_price: 870, img: "Keidiers_computer_Case.jpeg"
    },
    {
        id: 40, product_name: "Monster Shape Gaming Core Computer Case", desc: "The Monster Shap Computer Case delivers a bold and aggressive design for gamers who want their setup to stand out. With superior airflow, ample space for high-end components, and customizable RGB lighting, it combines performance and style seamlessly. Its striking build and durable construction make it perfect for both serious gaming and showcasing your rig.",
        price: 740, old_price: 780, img: "Monster_shape_gaming_Case.avif"
    },
    {
        id: 41, product_name: "Elong Computer gaming Case", desc: "This high performance gaming computer case offers a sleek, modern design with excellent airflow and component compatibility. With support for multiple fan and radiator configurations, tempered glass side panels, and a spacious interior, it's built to house high end hardware while looking sharp. Ideal for gamers and builders who need both function and style in one chassis",
        price: 650, old_price: 700, img: "Elong_Case.jpeg"
    },
    {
        id: 42, product_name: "Prism Midterm", desc: "The Prism Tower Gaming Case in sleek white and black combines striking aesthetics with high-performance functionality. Its spacious interior and optimized airflow support high-end components while keeping your system cool. With tempered glass panels and customizable RGB lighting, this case offers both style and practicality for gamers and PC enthusiasts.",
        price: 540, old_price: 590, img: "Prism_Midtower.jpg"
    },
    {
        id: 43, product_name: "Snow White Case", desc: "The Pure Snow White Gaming Case features a clean, minimalist design that stands out with its crisp, all-white finish. Built with optimized airflow and ample interior space, it supports high-performance components while keeping your system cool and organized. With tempered glass panels and a sleek modern look, this case brings both elegance and performance to any gaming setup.",
        price: 480, old_price: 410, img: "Snow_White_Case.jpeg"
    },
    {
        id: 44, product_name: "Midtower Case", desc: "This Mid-Tower Computer Case offers the perfect balance of size, performance, and versatility for gaming and everyday builds. With support for full-sized GPUs, multiple cooling options, and efficient cable management, it ensures a clean and cool system setup. Its modern design and durable construction make it ideal for both first-time builders and experienced PC enthusiasts.",
        price: 350, old_price: 425, img: "Midtower_Case.jpeg"
    },
    {
        id: 45, product_name: "Clear Blue Light Case", desc: "The Clear Blue Light Gaming Case features a transparent design accented with soft blue LED lighting for a sleek, futuristic look. Its optimized airflow and spacious interior support high-performance components while keeping your system cool during intense gaming sessions. With tempered glass panels and clean cable routing, it brings both style and functionality to any setup.",
        price: 280, old_price: 315, img: "Clear_Blue_Light_Case.webp"
    },
    {
        id: 46, product_name: "Purple Computer Case", desc: "This sleek purple gaming case combines style and performance, featuring a spacious interior for high-end components and efficient airflow to keep your system cool. Its striking purple finish and customizable RGB lighting make it a standout centerpiece for any gaming setup. Designed for both aesthetics and functionality, it supports multiple fans, radiators, and cable management options for a clean, professional build.",
        price: 200, old_price: 240, img: "Purple_Computer_Case.webp"
    },
    {
        id: 47, product_name: "Pink Computer Case", desc: "This vibrant pink gaming case blends eye-catching style with high performance, offering ample space for powerful components and optimized airflow for cooling. Its bold color and customizable RGB lighting make it a centerpiece for any setup, while smart cable management and fan support keep your build clean and efficient.",
        price: 200, old_price: 240, img: "Pink_Computer_Case.webp"
    },
    {
        id: 48, product_name: "Plain Pure Black Computer Case", desc: "This sleek black computer case combines minimalist style with practical design, providing ample space for components and efficient airflow for reliable cooling. Its clean, understated look fits seamlessly into any setup, while thoughtful cable management keeps your build organized.",
        price: 120, old_price: 166, img: "Plain_Black_computer_Case.jpeg"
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

    // Need to get the file name of the files
    const urlPath = window.location.pathname;
    const fileName = urlPath.split('/').pop();
    console.log(fileName);

    // Start of for loop function to get the javascript links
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

    // End of for loop function to get java script links

    // This will return the javascript links
    document.getElementById("javascript_links").innerHTML = y;

    // This is the start of the for loop for the divs container for products
    divs_container = "";
    for (var i = 0; i < products4.length; i++) {
        divs_container += `
                    <div class="card">
                        <h4 class="center"><b>${products4[i].product_name}</b></h4>
                        <img src="images/${products4[i].img}" alt="${products4[i].product_name}">
            <div class="container">
                <p>${products4[i].desc}<br><br>
                Price: $${products4[i].price} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp<del> <span class="greyText"> Old Price: $${products4[i].old_price} </span> </del> </p>
                <input class="button1 add-cart" type="button" value="Add to Cart"
                data-id="${products4[i].id}"
                data-name="${products4[i].product_name}"
                data-price="${products4[i].old_price}"
                data-image="${products4[i].img}">
                <br>
            </div>
        </div>`;
    }
    // End of the loop for the divs container


    // Get the document value from products 4 to pop up on my html page
    document.getElementById("products4").innerHTML = divs_container;


    // Used document.querySelectorAll to select all buttons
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
    // End of for loop for the cartButtons
}

// End of Init function


// Created an addEventListener for my main functions
window.addEventListener("load", init_links);