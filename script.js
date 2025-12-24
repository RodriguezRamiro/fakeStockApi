import { fakeStockAPI } from '/fakeStockApi.js'


const date = document.getElementById('current-year')

date.textContent = new Date().getFullYear()

//set to null for initial page render
let prevPrice = null

setInterval(function(){
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)



function renderStockTicker(){
    console.log('StockData')
}