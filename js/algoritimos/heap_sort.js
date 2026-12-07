function swap(array, index1, index2) {
    [array[index1], array[index2]] = [array[index2], array[index1]];
}

function heapify(array, index, length = array.length) {
    let maior = index;
    const left = index * 2 + 1;
    const right = index * 2 + 2;

    if (left < length && array[left] > array[maior]) {
        maior = left;
    }

    if (right < length && array[right] > array[maior]) {
        maior = right;
    }

    if (maior !== index) {
        swap(array, index, maior);
        heapify(array, maior, length);
    }

    return array;
}

function heapSort(array) {
    for (let i = (array.length >> 1) - 1; i >= 0; i--) {
        heapify(array, i);
    }

    for (let i = array.length - 1; i > 0; i--) {
        swap(array, 0, i);

        heapify(array, 0, i);
    }

  return array;
}