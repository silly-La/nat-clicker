let clickdisp = document.getElementById("weigh"); document.getElementById("fatass");
let natweight = 0;
let basemult = 2;
//oh boy, here we go again
function add() {
    let numToAdd = 1
    numToAdd *= basemult
    natweight += numToAdd;
    clickdisp.textContent = natweight;
}