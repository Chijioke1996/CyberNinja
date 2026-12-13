const menu = document.querySelector(".menu")
const closeBtn = document.querySelector(".close")
const cyberSmall = document.querySelector(".logo-cyber-small")
const dropDownMenu = document.querySelector("ul")

menu.addEventListener("click", () => {
    cyberSmall.style.display = "none"
    dropDownMenu.style.display = "flex"
    menu.style.display = "none"
    closeBtn.style.display = "flex"
})

closeBtn.addEventListener("click", () => {
    cyberSmall.style.display = "flex"
    dropDownMenu.style.display = "none"
    menu.style.display = "flex"
    closeBtn.style.display = "none"
    window.location.reload()
})

