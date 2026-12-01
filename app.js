const request = require("request")
const forcast = (nameOfCountry, callBack) =>{
    const url = "http://api.weatherapi.com/v1/current.json?key=e082e3703c1b4c59b86142330260112&q="+ nameOfCountry +"&aqi=no"
    request({ url, json: true }, (error, response) => {
        if (error) {
        callBack(" WRONG IN NETWORK", undefined)
        } else if (response.body.error) {
        callBack(response.body.error.message, undefined)
        } else {
        callBack(undefined, { Temperature: response.body.current.temp_c, longitude: response.body.location.lon, latitude: response.body.location.lat })
        }   
    })
}
const country = process.argv[2]

forcast(country, (error, data) => {
    console.log("ERROR : ", error)
    console.log("DATA : ", data)
})