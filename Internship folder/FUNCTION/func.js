//a function is a set of reuseable code which can be used at any time by calling it

/*function happyBirthday(username, age) {
    console.log(`Happy birthday ${username}! You are now ${age}.`); 
    console.log(`happy birthday ${username} we're so happy you are ${age}`)
} happyBirthday("emile", 23);

happyBirthday("blessing", 20);
*/


function subtract(x , z) {
    return x - z;
}
function divide(x , y) {
    return x / y;    
}
console.log(subtract(15, 10));
console.log(divide(5, 10));

function isEven(Number) {
    return Number % 5 === 1 ? true : false;
} 
console.log(isEven(11));

function isEmailValid(email) {
    if (email.includes("@")) {
        return true;
    }
    else{
        return false;
    }
    //return email.includes("@") ? true : false;  This is the tenery function of it
}
console.log(isEmailValid("johnnji00@gmail.com"));