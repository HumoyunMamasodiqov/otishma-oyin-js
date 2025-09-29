let btn = document.querySelector('.btn')
let askar = document.querySelector('.askar')

btn.addEventListener('click', ()=> {
    const oq = document.createElement("div");
        oq.classList.add("nishon");
        document.body.appendChild(oq);
       let ot = setInterval(function() {
        oq.style.transform = ' translateX(1700px)'
        oq.style.transition = "0.5s all ease";
       })
        

})
document.addEventListener('keydown', (a) => {
    if (a.key === "Enter") {  // Enter tugmasi bosilganda
        const oq = document.createElement("div");
        oq.classList.add("nishon");
        document.body.appendChild(oq);
       let ot = setInterval(function() {
        oq.style.transform = ' translateX(1700px)'
        oq.style.transition = "0.5s all ease";
        
       })    }
    else if (a.key === "ArrowRight") {
        askar.style.transform += " translateX(5px)"
    }
    else if (a.key === "ArrowLeft") {
        askar.style.transform += " translateX(-5px)"
    }
    else if (a.key === "ArrowDown") {
        askar.style.transform += " translateX(5px)"
    }
    else if (a.key === "ArrowUp") {
        askar.style.transform += " translateX(5px)"
    }
});


