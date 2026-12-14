// Shared logic. Adds "Cart (n)" and Login / Logout links to the navbar on every page.
// It loads the Supabase library and config itself if the page hasn't already.
(function () {
    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var s = document.createElement("script")
            s.src = src
            s.onload = resolve
            s.onerror = reject
            document.head.appendChild(s)
        })
    }

    function cartCount() {
        try {
            var cart = JSON.parse(localStorage.getItem("nostra_cart"))
            if (!Array.isArray(cart)) return 0
            return cart.reduce(function (n, item) { return n + item.quantity }, 0)
        } catch (e) {
            return 0
        }
    }

    // Other scripts call this after the cart changes
    window.updateCartCount = function () {
        var links = document.querySelectorAll(".cart-link")
        for (var i = 0; i < links.length; i++) {
            links[i].textContent = "Cart (" + cartCount() + ")"
        }
    }

    function addCartItem(containerSelector, itemClass) {
        var box = document.querySelector(containerSelector)
        if (!box) return
        var p = document.createElement("p")
        if (itemClass) p.className = itemClass
        var a = document.createElement("a")
        a.href = "cart.html"
        a.className = "cart-link"
        a.textContent = "Cart (" + cartCount() + ")"
        p.appendChild(a)
        box.appendChild(p)
    }

    function addLoginItem(containerSelector, itemClass, user, isAdmin) {
        var box = document.querySelector(containerSelector)
        if (!box) return

        var p = document.createElement("p")
        if (itemClass) p.className = itemClass

        if (isAdmin) {
            // Only admins ever get this link (the page itself is also protected in the database)
            var adminP = document.createElement("p")
            if (itemClass) adminP.className = itemClass
            var adminA = document.createElement("a")
            adminA.href = "admin.html"
            adminA.textContent = "Admin"
            adminP.appendChild(adminA)
            box.appendChild(adminP)
        }

        if (user) {
            // Logged-in customers also get a "My Orders" link
            var ordersP = document.createElement("p")
            if (itemClass) ordersP.className = itemClass
            var ordersA = document.createElement("a")
            ordersA.href = "orders.html"
            ordersA.textContent = "My Orders"
            ordersP.appendChild(ordersA)
            box.appendChild(ordersP)
        }

        var a = document.createElement("a")
        if (user) {
            a.href = "#"
            a.textContent = "Logout"
            a.title = user.email || ""
            a.addEventListener("click", async function (e) {
                e.preventDefault()
                await db.auth.signOut()
                window.location.href = "index.html"
            })
        } else {
            a.href = "login.html"
            a.textContent = "Login"
        }

        p.appendChild(a)
        box.appendChild(p)
    }

    async function start() {
        // Cart link first, so it shows even if login can't load
        addCartItem(".navbar-links", "")
        addCartItem(".side-navbar-links", "link-nav")

        try {
            if (!window.supabase) {
                await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js")
            }
            if (typeof db === "undefined") {
                await loadScript("supabase-config.js")
            }

            var result = await db.auth.getSession()
            var user = result.data.session ? result.data.session.user : null

            var isAdmin = false
            if (user) {
                var check = await db.rpc("is_admin")
                isAdmin = check.data === true
            }

            addLoginItem(".navbar-links", "", user, isAdmin)
            addLoginItem(".side-navbar-links", "link-nav", user, isAdmin)
        } catch (err) {
            console.error("Could not start login:", err)
        }
    }

    start()
})()
