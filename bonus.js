/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let endIndex = nums.length - 1,
    startIndex = 0,
    k = 0;

  while (nums[endIndex] === val) {
    endIndex--;
  }

  if (endIndex === -1) {
    return 0;
  }

  while (startIndex < endIndex) {
    if (nums[startIndex] !== val) {
      k++;
      startIndex++;
    } else if (nums[startIndex] === val) {
      nums[startIndex] = nums[endIndex];
      nums[endIndex] = val;
      endIndex--;
      startIndex++;
      k++;

      while (nums[endIndex] === val) {
        endIndex--;
      }
    }
    // console.log(k);
  }

  if (startIndex === endIndex && nums[startIndex] !== val) k++;

  // console.log(k);

  return k;
};
