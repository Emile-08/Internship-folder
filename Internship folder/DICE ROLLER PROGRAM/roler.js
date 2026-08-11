
/*This first step is to declare the variables in the function rollDice()
1. declare the constant numofDice
2. declare the constant diceResult
3. declare the constant diceImage
4. create and declare two empty arrays for storing dice values and images*/ 
function rollDice() {
    const numofDice = Number(document.getElementById("inputid").value) ;
    const diceResult = document.getElementById("diceResult");
    const diceImage = document.getElementById("diceImage");

    const values = [];//Thisis an empty array of values that will be used to store the random values of the dice rolled
    const images = [];//This is an empty array of images that will be used to store the images of the dice rolled

    /* Create a for loop that will loop once for every number that we roll, and we rool a randiom number odepending in the number of dice selected*/
    for (let i = 0; i < numofDice; i++) {//for loop starts with the initialization of i=0 and then a condition of i being beign less than the number of dice and then incrementing i by 1
         const randomValue = Math.floor(Math.random() * 6) + 1;//generates a random number between 1 and 6 and doesnt have a decimal value

        values.push(randomValue);// takes our array of values and pushes the random value into it
        images.push(`<img src="dice/${randomValue}.png" alt="Dice ${randomValue}" class="dice">`);//takes our array of images and pushes the image of the random value into it
    }
    diceResult.textContent = `dice: ${values.join(", ")};`//this takes the array of values and joins them together with a comma and a space in between each value and then displays it in the diceResult element
    diceImage.innerHTML = images.join(" ");//this takes the array of images and joins them together with a space in between each image and then displays them in the diceImage element
}