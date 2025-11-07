function myShift(arr) {
  if (arr.length === 0) return undefined;
  let first = arr[0];
  for (let i = 1; i < arr.length; i++) {
    arr[i - 1] = arr[i];
  }
  arr.length = arr.length - 1;
  return first;
}
