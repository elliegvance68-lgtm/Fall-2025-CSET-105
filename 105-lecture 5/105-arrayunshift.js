function myUnshift(arr, ...values) {
  let newArr = [];
  for (let i = 0; i < values.length; i++) {
    newArr.push(values[i]);
  }
  for (let i = 0; i < arr.length; i++) {
    newArr.push(arr[i]);
  }
  for (let i = 0; i < newArr.length; i++) {
    arr[i] = newArr[i];
  }
  return arr.length;
}
