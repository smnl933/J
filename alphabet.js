let alphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
let button = document.getElementById("alphabet");
let lettres = document.getElementById("lettres");



button.addEventListener("click" , () => {
    lettres.innerHTML += `<p>${alphabet}</p>`;
 })
