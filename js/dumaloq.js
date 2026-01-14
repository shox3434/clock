const secundHand = document.getElementById('second-hand');
const minuteHand = document.getElementById('minute-hand');
const hourHand = document.getElementById('hour-hand');

function clockHand(){
    const date = new Date()
    
    const secund = date.getSeconds() / 60;
    const minute = date.getMinutes() / 60;
    const hour = date.getHours() / 12;

    nimagadir(secundHand, secund)
    nimagadir(minuteHand, minute)
    nimagadir(hourHand, hour)
}
    function nimagadir(element, rotation){
        element.style.setProperty('--rotate', rotation*360)
    }

    setInterval(clockHand, 1000)
