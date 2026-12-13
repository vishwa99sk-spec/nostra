var btn = document.getElementById("btn")
var statusMsg = document.getElementById("form-status")

btn.addEventListener("click", async function () {
    var name = document.getElementById("name").value.trim()
    var email = document.getElementById("email").value.trim()
    var message = document.getElementById("message").value.trim()
    var button = btn.querySelector("button")

    if (!name || !email || !message) {
        statusMsg.style.color = "#ff8a8a"
        statusMsg.textContent = "Please fill in all fields."
        return
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        statusMsg.style.color = "#ff8a8a"
        statusMsg.textContent = "Please enter a valid email address."
        return
    }

    button.disabled = true
    statusMsg.style.color = "white"
    statusMsg.textContent = "Sending..."

    var result = await db.from("contact_messages").insert({
        name: name,
        email: email,
        message: message
    })

    button.disabled = false

    if (result.error) {
        console.error(result.error)
        statusMsg.style.color = "#ff8a8a"
        statusMsg.textContent = "Sorry, something went wrong. Please try again."
        return
    }

    statusMsg.style.color = "#7dff9b"
    statusMsg.textContent = "Message sent! We'll get back to you soon."
    document.getElementById("name").value = ""
    document.getElementById("email").value = ""
    document.getElementById("message").value = ""
})

var sidenavbar = document.querySelector(".side-navbar")

function showmenu() {
    sidenavbar.style.left = "0"
}
function closemenu() {
    sidenavbar.style.left = "-50%"
}
