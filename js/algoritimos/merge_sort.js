function merge(arr, left, middle, right) {
  const l1 = middle - left + 1;
  const l2 = right - middle;

  const arr1 = new Array(l1);
  const arr2 = new Array(l2);

  for (let i = 0; i < l1; ++i) {
        arr1[i] = arr[left + i];
  }
  
  for (let i = 0; i < l2; ++i) {
        arr2[i] = arr[middle + 1 + i];
  }

  let i = 0, j = 0, k = left;

  while (i < l1 && j < l2) {
    if (arr1[i] <= arr2[j]) {
        arr[k] = arr1[i];
        i++;
    } else {
        arr[k] = arr2[j];
        j++;
    }

    k++;
  }

  while (i < l1) {
        arr[k] = arr1[i];
        i++;
        k++;
  }

  while (j < l2) {
        arr[k] = arr2[j];
        j++;
        k++;
  }
}

function mergeSort(arr, left = 0, right = arr.length - 1) {
    if (left >= right) {
        return arr;
    }

    const middle = left + ((right - left) >> 1);

    mergeSort(arr, left, middle);
    mergeSort(arr, middle + 1, right);

    merge(arr, left, middle, right);

    return arr;
}