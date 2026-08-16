/*This first step is to declare the variables in the function rollDice()
1. declare the constant numofDice
2. declare the constant diceResult
3. declare the constant diceImage
4. create and declare two empty arrays for storing dice values and images*/ 
function rollDice() {

    const numofDice = Number(document.getElementById("inputid").value);
    const diceResult = document.getElementById("diceResult");
    const diceImage = document.getElementById("diceImage");

    // Check if the user entered a valid number from 1 to 6
    if (!Number.isInteger(numofDice) || numofDice < 1 || numofDice > 6) {
        window.alert("Pease enter a valid number");
        //diceResult.textContent = "Error: Please enter a number between 1 and 6.";
        // diceResult.style.color = "red";

        diceImage.innerHTML = "";

        return;
    }

    // Arrays for dice values and images
    const values = [];
    const images = [];

    // Roll the dice
    for (let i = 0; i < numofDice; i++) {

        // Generate a random number from 1 to 6
        const randomValue = Math.floor(Math.random() * 6) + 1;

        // Store the random value
        values.push(randomValue);

        // Store the corresponding dice image
        images.push(
            `<img src="dice/${randomValue}.png" 
                  alt="Dice ${randomValue}" 
                  class="dice">`
        );
    }

    // Display the dice values
    diceResult.textContent = `Dice: ${values.join(", ")}`;

    // Reset text color after valid input
    diceResult.style.color = "black";

    // Display the dice images
    diceImage.innerHTML = images.join(" ");
}