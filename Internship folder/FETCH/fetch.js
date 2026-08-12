  fetchData();//Calls the function immediately the page loads

 async function fetchData() {   //tomake the function use the keyword AWAIT
    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if( pokemonName === ""){//This code means if when you lunch the program, the input box is empty display the message below in a pop-up menu.
            alert("Please enter a Pokemon's name.");
            return;
        }
        if (pokemonName === Number) {
           alert("Please enter a valid Pokemon name.")
        } else {
            
        }
        /*if(!response.ok) {
            throw new Error("Could not find data");
        } *///This code will display an error because the code will execute as the code runs and with no pokemon to work with it will display a message about the back_default not available, that is undefined properties
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";
        
        console.log(data);
    } 
    catch (error) {
        console.error(error);
    }
 }