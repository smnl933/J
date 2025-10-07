let alphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
let button = document.getElementById("alphabet");
let lettres = document.getElementById("lettres");
let i = 0;



button.addEventListener("click", () => { 
    if( i > 25  ) { 
       i = 0;  
    }
    lettres.innerHTML += `<p>${alphabet[i]}</p>`;
i++;

});

