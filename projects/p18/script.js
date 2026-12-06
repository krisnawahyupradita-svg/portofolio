const tombol = document.getElementById("tombol");

// mindah tombol biar acak

function acakTombol() {
    const maxX = window.innerWidth - tombol.offsetWidth;
    const maxY = window.innerHeight - tombol.offsetHeight;


    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    tombol.style.left = x + "px";
    tombol.style.top = y + "px";
}


// kursor deket = kabur
tombol.addEventListener("mouseover", acakTombol);