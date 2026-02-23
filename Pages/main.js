const bookingDetails = [
    {
        "navn": "granstua",
        "sengeplasser": 4,
        "standard": "høy",
        "badstue": true,
        "ukepris": 12000,
        "juleferie": false,
        "vinterferie": false,
        "påskeferie": true
    },
    {
        "navn": "granbo",
        "sengeplasser": 6,
        "standard": "middels",
        "badstue": false,
        "ukepris": 15000,
        "juleferie": true,
        "vinterferie": true,
        "påskeferie": false
    },
    {
        "navn": "grantoppen",
        "sengeplasser": 8,
        "standard": "lav",
        "badstue": false,
        "ukepris": 16000,
        "juleferie": false,
        "vinterferie": true,
        "påskeferie": false
    },
    {
        "navn": "granhaug",
        "sengeplasser": 10,
        "standard": "høy",
        "badstue": true,
        "ukepris": 30000,
        "juleferie": false,
        "vinterferie": true,
        "påskeferie": false
    },
    {
        "navn": "granbunnen",
        "sengeplasser": 6,
        "standard": "høy",
        "badstue": true,
        "ukepris": 22000,
        "juleferie": true,
        "vinterferie": true,
        "påskeferie": false
    },
    {
        "navn": "granstigen",
        "sengeplasser": 10,
        "standard": "middels",
        "badstue": true,
        "ukepris": 26000,
        "juleferie": true,
        "vinterferie": false,
        "påskeferie": true,
    },
    {
        "navn": "granhytta",
        "sengeplasser": 8,
        "standard": "lav",
        "badstue": true,
        "ukepris": 18000,
        "juleferie": true,
        "vinterferie": true,
        "påskeferie": true
    },
    {
        "navn": "granhygga",
        "sengeplasser": 12,
        "standard": "middels",
        "badstue": false,
        "ukepris": 25000,
        "juleferie": false,
        "vinterferie": true,
        "påskeferie": true
    },  
]

let currentlySelectedBookingOption = null
let bookingOptionIndex = 0


function bookingOptionClicked(){
    window.location.href = "http://127.0.0.1:5501/Pages/details.html?name=" + currentlySelectedBookingOption
}


function getBookingDetails(name){
    for (let index = 0; index < bookingDetails.length; index++){
        const details = bookingDetails[index]

        if (details.navn == name){
            return details
        }
    }
}


function updateBookingOption(name){
    currentlySelectedBookingOption = name

    const details = getBookingDetails(name)

    const bookingOption = document.getElementById("bookingOption")

    const imagePath = "../Images/" + name + ".jpg"
    const imageElement = document.getElementById("bookingOptionImage")
    imageElement.src = imagePath

    const nameElement = document.getElementById("bookingOptionName")
    nameElement.innerText = name.substring(0, 1).toUpperCase() + name.substring(1, name.length)

    const descriptionElement = document.getElementById("bookingOptionDescription")
    descriptionElement.innerText = details.ukepris + "kr/uke" +
    " Jul: " + (details.juleferie ? "✅" : "❌") +
    " Vinter: " + (details.vinterferie ? "✅" : "❌") +
    " Påske: " + (details.påskeferie ? "✅" : "❌")

    bookingOption.addEventListener("click", bookingOptionClicked)
}


updateBookingOption(bookingDetails[bookingOptionIndex].navn)


const nextBookingOptionButton = document.getElementById("nextOptionButton")
nextBookingOptionButton.addEventListener("click", function(){
    bookingOptionIndex++

    if (bookingOptionIndex > bookingDetails.length){
        bookingOptionIndex = 0
    }

    updateBookingOption(bookingDetails[bookingOptionIndex].navn)
})

const previousBookingOptionButton = document.getElementById("previousOptionButton")
previousBookingOptionButton.addEventListener("click", function(){
    bookingOptionIndex--

    if (bookingOptionIndex < 0){
        bookingOptionIndex = bookingDetails.length
    }

    updateBookingOption(bookingDetails[bookingOptionIndex].navn)
})