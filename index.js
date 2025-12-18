const inputColor = document.getElementById("input-color")
const schemeOption = document.getElementById("scheme-option")
const getSchemeBtn = document.getElementById("get-scheme")

const baseUrl = "https://www.thecolorapi.com/scheme?"


values()

getSchemeBtn.addEventListener("click", function(e) {
    e.preventDefault()
    values()
})

function apiUrl() {
    const inputColorApiValue = `hex=${inputColor.value.replace("#", "")}`
    const schemeOptionApiValue = `mode=${schemeOption.value}`
    
    const endpointUrl = `${inputColorApiValue}&${schemeOptionApiValue}`
    /* Created an API URL */
    return baseUrl + endpointUrl
}

function values() {


    fetch(apiUrl())
     .then(res => res.json())
     .then(data => {
        /* Created an array of scheme colors */
        const colorsArr = data.colors.map(color => color.hex.value)
        /* styled each div with appropriate color*/
        const containers = document.querySelectorAll(".color-container")
        containers.forEach((container, i) => container.style.backgroundColor = colorsArr[i])
        /* writing appropriate hex value to each div container */
        const textHexValue = document.querySelectorAll(".hex-color")
        textHexValue.forEach((hexValue, i) => hexValue.textContent = colorsArr[i])
     })

}