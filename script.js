document.addEventListener("DOMContentLoaded", function () { 

    setTimeout(function () {
        alert("Welcome to Café Moon ! \n Enjoy our coffee, desserts and brunch.");
    });
    
    let buttons = document.querySelectorAll(".menu-item button");
    buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        let item = button.parentElement.querySelector(".dish-name").textContent;
        let price = button.parentElement.querySelector(".price").textContent;

        alert("You selected " + item + "\nPrice: " + price);

    });
    });



    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.textContent = "Added ✓";

            setTimeout(function () {
                button.textContent = "Order now";
            }, 1500);

        });

    });


    
    let links = document.querySelectorAll("nav a");

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            let section = document.querySelector(
                link.getAttribute("href")
            );

            section.scrollIntoView({
                behavior: "smooth"
            });

        });

    });



});
