// Simple shopping cart saved in the browser (localStorage).
// Prices here are only for display. The server recalculates the real prices when you place an order.
var CART_KEY = "nostra_cart"

function getCart() {
    try {
        var cart = JSON.parse(localStorage.getItem(CART_KEY))
        return Array.isArray(cart) ? cart : []
    } catch (e) {
        return []
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch (e) {
        console.error("Could not save cart", e)
    }
    if (window.updateCartCount) window.updateCartCount()
}

function addToCart(product) {
    var cart = getCart()
    var found = cart.find(function (item) { return item.id === product.id })
    if (found) {
        found.quantity = Math.min(found.quantity + 1, 20)
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image_url: product.image_url,
            quantity: 1
        })
    }
    saveCart(cart)
}

function setQuantity(id, quantity) {
    var cart = getCart()
    cart = cart
        .map(function (item) {
            if (item.id === id) item.quantity = Math.min(quantity, 20)
            return item
        })
        .filter(function (item) { return item.quantity > 0 })
    saveCart(cart)
}

function removeFromCart(id) {
    saveCart(getCart().filter(function (item) { return item.id !== id }))
}

function clearCart() {
    saveCart([])
}

function cartTotal() {
    return getCart().reduce(function (sum, item) { return sum + item.price * item.quantity }, 0)
}
