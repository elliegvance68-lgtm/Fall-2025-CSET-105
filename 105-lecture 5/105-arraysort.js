function getMinIndex(arr) {
  let minIndex = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[minIndex]) {
      minIndex = i;
    }
  }
  return minIndex;
}

function mySort(arr) {
  let copy = arr.slice();
  let result = [];
  while (copy.length > 0) {
    let minIndex = getMinIndex(copy);
    result.push(copy[minIndex]);
    copy.splice(minIndex, 1);
  }
  return result;
}
