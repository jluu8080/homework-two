//Dating Problem//////////////////
let ticketNum = 3;
let ticketCost = 14;
let ttCost = ticketNum * ticketCost;

let ticketNumElement = document.getElementById("ticketNum");
ticketNumElement.textContent += ticketNum; //Using += leaves what's already in the p-tag and just adds onto

let ticketCostElement = document.getElementById("ticketCost");
// ticketCostElement.textContent += ticketCost;
ticketCostElement.textContent += `${ticketCost.toFixed(2)}`;

let ttCostElement = document.getElementById("ttCost");
// ttCostElement.textContent += ttCost;

//Template Literal: For adding spacing and what not
ttCostElement.textContent += `${ttCost.toFixed(2)}`;



//Shopping Problem/////////////////
let bank = 235.87;

let jacketPrice = 70;

let shirtPrice = 35;
let pantsPrice = 75;
let shoesPrice = 60;

bank -= (shirtPrice+pantsPrice+shoesPrice);

let bankElement = document.getElementById("bank");
bankElement.textContent += `${bank}`;


let addJacket = bank >=jacketPrice;
let addJacketElement = document.getElementById("addJacket");
addJacketElement.textContent += `${addJacket}`;




//Pizza Problem//////////////////////
let studentPizza = Math.floor(4*8/2.50);
let profPizza = 32 - (studentPizza*2.5);

let studentPizzaElement = document.getElementById("studentPizza");
studentPizzaElement.textContent += `${studentPizza}`;

let profPizzaElement = document.getElementById("profPizza");
profPizzaElement.textContent += `${profPizza}`;



//Monty's Mega Bar Problem///////////////
let adultPrice = 12;
let childPrice = 6;
let drinkPrice = 1.50;

let Monty = (adultPrice*2) + childPrice + (drinkPrice*3);

let montyElement = document.getElementById("Monty");
montyElement.textContent +=`${Monty}`;


//Average Earned Tips////////////////////
let tips = (202.45+134.97+256.63+178.22)/4;

let tipsElement = document.getElementById("tips");
tipsElement.textContent += `${tips}`;