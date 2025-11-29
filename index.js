let corps = document.querySelector('body')
let txt = document.querySelector('p')
    
setInterval(()=>{
    h1  = Math.floor(Math.random()*251)
    h2  = Math.floor(Math.random()*251)
    h3  = Math.floor(Math.random()*251)
    txt.textContent= 'rgb('+ h1 +','+ h2 +','+ h3 +')'
    corps.style.setProperty('---x',h1)
    corps.style.setProperty('---y',h2)
    corps.style.setProperty('---z',h3)
}, 1000)


console.log(couleur)