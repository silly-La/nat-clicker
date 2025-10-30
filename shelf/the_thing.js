let clickdisp = document.getElementById("weigh"); document.getElementById("fatass"); document.getElementsByClassName("upgrades");
let upg1Disp = document.getElementById("upg1PriceDisp"); let upg2Disp = document.getElementById("upg2PriceDisp");
let upg3Disp = document.getElementById("upg3PriceDisp"); let upg4Disp = document.getElementById("upg4PriceDisp");
let baseMultDisp = document.getElementById("currentmult"); let autoDisp = document.getElementById("autoText");
let natweight = parseInt(localStorage.getItem("weight")) || 0;
let basemult = parseInt(localStorage.getItem("totalMult")) || 1;

let numToAdd = 1;
let foodStack = 0;
let critCheck = parseInt(localStorage.getItem("upgrade4")) || 1;
let chanceNumber1 = 12;
let chanceNumber2 = 40;
let tempMult = 1;
let critUse = false;
let clickUpgPrice1 = parseInt(localStorage.getItem("upg1Price")) || 20;
let clickUpgPrice2 = parseInt(localStorage.getItem("upg2Price")) || 100;
let clickUpgPrice3 = parseInt(localStorage.getItem("upg3Price")) || 400;
let clickUpgPrice4 = localStorage.getItem("upg4Price") || 3000;
//oh boy, here we go again
function add() {
    critChance();
    numToAdd *= basemult
    if (critUse == true) {tempMult = 20; numToAdd *= tempMult}
    natweight += numToAdd; natweight += foodStack;
    Math.round(natweight * 100) / 100; //note to self: experiment with more functions later
    if (critUse == true) {numToAdd /= 20} //two 'if' statements with the same condition?? now this is awful
    tempMult = 1; critUse = false;
    dispUpd();
}
function dispUpd() {
    clickdisp.textContent = natweight;
    upg1Disp.textContent = clickUpgPrice1; upg2Disp.textContent = clickUpgPrice2;
    upg3Disp.textContent = clickUpgPrice3; upg4Disp.textContent = clickUpgPrice4;
    saveWeigh()
}
//click upgrades
function clickUpg1() {
    if (natweight < clickUpgPrice1) {alert("not enough to buy"); return}
    numToAdd += 0.4; natweight -= clickUpgPrice1; clickUpgPrice1 += 50;
    if (clickUpgPrice1 == 70) {alert("This upgrade will add the click power 0.4 per upgrade, also most of the upgrades doesn't have a purchase limit! but they do scale high after a while")}
    saveUpgs(); dispUpd(); //do i even need to explain¿ like, it's even on there
}
function clickUpg2() {
    if (natweight < clickUpgPrice2) {alert("not enough to buy"); return}
    numToAdd += 3; natweight -= clickUpgPrice2; clickUpgPrice2 += 100;
    if (clickUpgPrice2 == 200) {alert("This upgrade does the same as click upgrade, but instead of 0.4 per upgrade, it adds 3 instead!")}
    saveUpgs(); dispUpd();
}
function clickMult1() {
    if (natweight < clickUpgPrice3) {alert("not enough to buy"); return}
    foodStack *= 1.5; natweight -= clickUpgPrice3; clickUpgPrice3 *= 1.5;
    if (clickUpgPrice3 == 600) {alert("This will make your click eventually stronger each upgrade with a second addition, but it's price will increase 50% each purchase...")}
    saveUpgs(); dispUpd();
}
function critChanceBuy() { //gambling !!! :fire:
    if (natweight < clickUpgPrice4) {alert("not enough to buy"); return}
    if (clickUpgPrice4 == null) {alert("already bought"); return}
    critCheck == 1; natweight -= clickUpgPrice4; clickUpgPrice4 = null;
    if (clickUpgPrice4 == null) {alert("This upgrade will add a chance of *20 to click every 1 in 12, and a *1.5 to weight every 1 in 40, this upgrade can't be bought again during your current run")}
    saveSingleUpgs(); dispUpd();
}
function critChance() {
    if (critCheck != 1) {return /*does nothing*/}
    const clickRoll = Math.floor(Math.random() * chanceNumber1)
    const multRoll = Math.floor(Math.random() * chanceNumber2)
    if (clickRoll == 1) {critUse = true; console.log("click crit!")} if (multRoll == 1) {natweight *= 1.5; console.log("weight crit!")}
}

//auto upgrades
function autoUpg1() {/*im lazy, next commit*/}

function saveWeigh() { //not to be used until adding the full reset function
    localStorage.setItem("totalMult", basemult); //why do i put this here, knowing it will not be changed in a while?
    localStorage.setItem("weight", natweight);
}
function saveUpgs() { //now imagine this built like a server build or some shit like that
    localStorage.setItem("baseClickAdd", numToAdd);
    localStorage.setItem("upg1Price", clickUpgPrice1); localStorage.setItem("upg2Price", clickUpgPrice2); localStorage.setItem("upg3Price", clickUpgPrice3);
    //my head hurts btw
}
function saveSingleUpgs() {
     localStorage.setItem("upg4Price", clickUpgPrice4); localStorage.setItem("upgrade4", critCheck)
}