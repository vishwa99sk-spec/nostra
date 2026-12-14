var search = document.getElementById("search")
var container = document.querySelector(".product-container")

// Load products from Supabase and build the product boxes
async function loadProducts() {
    container.textContent = "Loading products..."

    var result = await db
        .from("products")
        .select("id, name, price, image_url, stock")
        .order("id")

    if (result.error) {
        console.error(result.error)
        container.textContent = "Could not load products. Please try again later."
        return
    }

    container.textContent = ""

    result.data.forEach(function (product) {
        var box = document.createElement("div")
        box.className = "product-box"

        var img = document.createElement("img")
        img.src = product.image_url
        img.alt = product.name
        img.height = 200
        img.width = 200

        var name = document.createElement("p")
        name.textContent = product.name

        var price = document.createElement("p")
        price.textContent = "₹" + product.price

        box.appendChild(img)
        box.appendChild(name)
        box.appendChild(price)

        // Low stock warning
        if (product.stock > 0 && product.stock <= 5) {
            var low = document.createElement("p")
            low.textContent = "Only " + product.stock + " left"
            low.style.color = "#c0392b"
            low.style.fontSize = "14px"
            box.appendChild(low)
        }

        var addBtn = document.createElement("button")
        addBtn.className = "add-cart-btn"

        if (product.stock <= 0) {
            // Sold out: button is disabled
            addBtn.textContent = "Out of stock"
            addBtn.disabled = true
            addBtn.style.opacity = "0.5"
            addBtn.style.cursor = "not-allowed"
        } else {
            addBtn.textContent = "Add to cart"
            addBtn.addEventListener("click", function () {
                addToCart(product)
                addBtn.textContent = "Added \u2713"
                setTimeout(function () { addBtn.textContent = "Add to cart" }, 1000)
            })
        }
        box.appendChild(addBtn)
        container.appendChild(box)
    })
}

// Search box: hides products whose name doesn't match
search.addEventListener("keyup", function (event) {
    var enteredtext = event.target.value.toLowerCase()
    var elements = container.querySelectorAll(".product-box")

    for (var count = 0; count < elements.length; count = count + 1) {
        var productname = elements[count].querySelector("p").textContent
        if (productname.toLowerCase().indexOf(enteredtext) < 0) {
            elements[count].style.display = "none"
        } else {
            elements[count].style.display = "block"
        }
    }
})

var sidenavbar = document.querySelector(".side-navbar")

function showmenu() {
    sidenavbar.style.left = "0"
}
function closemenu() {
    sidenavbar.style.left = "-50%"
}

loadProducts()
