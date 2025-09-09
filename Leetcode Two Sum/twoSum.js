var twoSum = function (nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] + nums[j] == target) {
        return [j, i];
      }
    }
  }
};
console.log(twoSum([2, 7, 5, 5], 10));
