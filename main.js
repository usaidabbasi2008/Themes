let  icon= document.querySelector(".icon");

icon.addEventListener("click",
    function(){
        document.querySelector("body").classList.toggle("bg")
        if(document.querySelector("body").className=="bg"){ 
            icon.className="icon fa-solid fa-sun";
        }   else{
            
            icon.className="icon fa-solid fa-moon";
            
        }
    }
)