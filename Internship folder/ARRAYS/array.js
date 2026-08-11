//An array  is a data structure that can hold more than one value at a time. 
// It is a collection of elements, each identified by an index or key. 
///Arrays are used to store multiple values in a single variable, making it easier to manage and manipulate data. 
//An array is created by using square brackets [] and separating the elements with commas.
//Arrays always begin with an index of 0. The first element of the array is at index 0, the second element is at index 1, and so on.


let fruits = ["apple", "banana", "orange", "grape", "kiwi"];
console.log(fruits);

//You can access individual elements of an array using their index. The index starts at 0 for the first element, 1 for the second element, and so on.
console.log("First fruit: " + fruits[0]); // Output: apple

//console.log("Third fruit: " + fruits[1]); // Output: orange

//Always add  + when you want to add a string and a variable in console.log() otherwise it will give an error.
//console.log(fruits[7]); // Output: undefined (index out of bounds)

//fruits.push("coconut");//Adds another element to the array
//fruits.pop();//used to remove the last element of the array

//fruits.unshift("guava");//used to add an element to the beginning of an array
//fruits.shift();//to remove an element from the beginning

/*let numOfFruits = fruits.length;
console.log(numOfFruits);*/                 //Used to get the length of an array


/*let index = fruits.indexOf("orange");
console.log(index) */     //Used to check the index(number) of a particular item on the  arrar
 //    for(let i = 0; i < fruits.length; i++){
   //     console.log(fruits[i]);
     //}                  // to put all the elements of the array fruits in a loop and display them all starting from the first and ending with the last, incrementing by 1
/*for(let fruit of fruits){
    console.log(fruit);
}*/   //shorter method of writting it

fruits.sort();