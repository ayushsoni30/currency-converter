const fromCurrency = document.getElementById("fromCurrency")
const toCurrency = document.getElementById("toCurrency")
const result = document.getElementById("result")


async function loadCurrencies(){

let res = await fetch("https://api.exchangerate-api.com/v4/latest/USD")
let data = await res.json()

let currencies = Object.keys(data.rates)

currencies.forEach(currency => {

let option1 = document.createElement("option")
option1.value = currency
option1.text = currency

let option2 = option1.cloneNode(true)

fromCurrency.appendChild(option1)
toCurrency.appendChild(option2)

})

fromCurrency.value="USD"
toCurrency.value="INR"

}

loadCurrencies()


async function convertCurrency(){

let amount = document.getElementById("amount").value
let from = fromCurrency.value
let to = toCurrency.value

let url = `https://api.exchangerate-api.com/v4/latest/${from}`

let res = await fetch(url)
let data = await res.json()

let rate = data.rates[to]

let converted = amount * rate

result.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`

}