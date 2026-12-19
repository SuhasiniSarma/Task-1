// Get data frm local strorage
let cart = JSON.parse(localStorage.getItem("cart"))||[];

// Select all buttons
let addButtons = document.querySelectorAll(".cart-btn");

//add event listeners to buttons
addButtons.forEach(function(button){
  addEventListener("click", function(){

    // Get product id from button
    let productId = Number(button.dataset.id);

    // Find product details from products list
    let selectedProduct = products.find(function(product){
      return productId === product.id;
    });

    // Check whether product is already placed in cart
    let existingItem = cart.find(function(item){
      return item.id === productId;
    });

    if(existingItem){
      // Increase quantity
      existingItem.quantity++;
    }

    else{
      // Add item to cart
      cart.push({
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        oldPrice: selectedProduct.oldPrice,
        image: selectedProduct.image,
        quantity: 1
      });
    }


    // save updated cart in local storage
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(selectedProduct.name + " added to cart!");
  })
})