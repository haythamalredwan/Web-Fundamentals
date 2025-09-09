let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let array = [];
//Combine them into a single array
array.push(array1);
array.push(array2);
console.log(array);

/*another way
array.push(array1[0], array1[1], array1[2]);
array.push(array2[0], array2[1], array2[2]);
console.log(array);
*/

/*another way
for (let i = 0; i < array1.length; i++) {
  array.push(array1[i]);
}
for (let j = 0; j < array2.length; j++) {
  array.push(array2[j]);
}
console.log(array);
*/
