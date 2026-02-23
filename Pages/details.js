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


const urlParams = new URLSearchParams(window.location.search)
const name = urlParams.get('name')


const backgroundImage = document.getElementById("backgroundImage")
backgroundImage.src = "../Images/" + name + ".jpg"

const titleDiv = document.getElementById("title")
titleDiv.innerText = name.substring(0, 1).toUpperCase() + name.substring(1, name.length)

function getBookingDetails(name){
    for (let index = 0; index < bookingDetails.length; index++){
        const details = bookingDetails[index]

        if (details.navn == name){
            return details
        }
    }
}

const bookingDetailsDiv = document.getElementById("bookingDetails")

const details = getBookingDetails(name)
bookingDetailsDiv.innerText = "Sengeplasser: " + details.sengeplasser + "\n" +
                              "Standard: " + details.standard + "\n" +
                              "Badstue: " + (details.badstue ? "Ja" : "Nei") + "\n" +
                              "Ukepris: " + details.ukepris + "kr"

const bookButtonChristmas = document.getElementById("bookButtonChristmas")
const bookButtonWinter = document.getElementById("bookButtonWinter")
const bookButtonEaster = document.getElementById("bookButtonEaster")

bookButtonChristmas.style.backgroundColor = details.juleferie ? "rgb(0, 255, 0)" : "rgb(255, 0, 0)"
bookButtonWinter.style.backgroundColor = details.vinterferie ? "rgb(0, 255, 0)" : "rgb(255, 0, 0)"
bookButtonEaster.style.backgroundColor = details.påskeferie ? "rgb(0, 255, 0)" : "rgb(255, 0, 0)"