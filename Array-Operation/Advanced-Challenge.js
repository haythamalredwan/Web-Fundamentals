//a.Write a program to remove duplicate elements from an array.
let array = [1, 2, 2, 3, 4, 4, 5];
//for loop to call all the elements
for (let i = 0; i < array.length; i++) {
  //for loop to recall the elements before i to compare
  for (let j = 0; j < i; j++) {
    //if to check if numbers are duplicated
    if (array[i] == array[j]) {
      //to remove the duplicated number
      array.splice(i, 1);
      //to re check if there is another number
      i--;
      //to break the recall loop
      break;
    }
  }
}
console.log(array);

//b. Write a program to rotate an array to the right by n positions.

let n = 2;
for (let i = 0; i < n; i++) {
  let last = array.pop();
  array.unshift(last);
}
console.log(array);
