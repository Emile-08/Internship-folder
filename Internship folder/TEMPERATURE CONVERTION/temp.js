const boxId = document.getElementById("boxId");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

function convert() {

    if (toFahrenheit.checked) {//in other words if the user selects the fahrenheit radio button
        temp = Number(boxId.value);//number here is to allow the function operate as a math operation
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(2) +"°F";
    } 
    else if (toCelsius.checked) {
        temp = Number(boxId.value);
        temp = (temp - 32) * 5/9;
        result.textContent = temp.toFixed(2) +"°C";//The result will be arranged in a 2dp 
    }
    else{
        result.textContent = "please select a unit";
}
}