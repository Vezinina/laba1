let header = document.querySelector("nav")

    window.onscroll = function(){
        if(window.scrollY > 100){
            header.style.background = "#212039"
        }
        
        else{
            header.style.background = "rgba(0, 0, 0, 0)"
        }
    }