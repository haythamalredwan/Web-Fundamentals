let colors = ["red", "blue", "green", "yellow", "purple"];
//Print the first and last elements of the array.
console.log(
  "First Element:",
  colors[0],
  "Last Element:",
  colors[colors.length - 1]
);
//Print the element at the second position.
console.log("Second Element:", colors[1]);
//Update the third element to orange and print the updated array.
colors.splice(2, 1);
colors.splice(2, 0, "orange");
console.log(colors);
