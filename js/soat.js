try{
    let hour = document.querySelector(".hour")
    let minute = document.querySelector(".minute")
    let secund = document.querySelector(".secund")

    function workingTime() {
        let time = new Date()

        let h = time.getHours( );
        let m = L=time.getMinutes( );
        let s = time.getSeconds( );

        hour.innerHTML = h < 10 ? '0' + h : h
        minute.innerHTML = m < 10 ? '0' + m : m
        secund.innerHTML = s < 10 ? '0' + s : s
        
    }setInterval(workingTime,1000)

    
}

catch(xato){
    console.log(xato);
    
}