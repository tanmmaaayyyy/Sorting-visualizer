const bubbleBtn = document.getElementById("bubble");
bubbleBtn.addEventListener("click", () => {
  stopSorting = true;   // stop any running sort
  isPaused = false;    // reset pause
  bubbleSort();        // start bubble sort
});
const selectionBtn= document.getElementById("selection");
selectionBtn.addEventListener("click",()=>{
  stopSorting = true;   // stop any running sort
  isPaused = false; 
  selectionSort();
});
const insertionbtn=document.getElementById("insertion");
insertionbtn.addEventListener("click",()=>{
  stopSorting=true;
  isPaused=false;
  insertionSort();
})
const mergebtn=document.getElementById("merge");
mergebtn.addEventListener("click",()=>{
  stopSorting=true;
  isPaused=false;
  mergeSort();
})
const quickbtn=document.getElementById("quick");
quickbtn.addEventListener("click",()=>{
  stopSorting=true;
  isPaused=false;
  quickSort();
})

async function bubbleSort() {
  stopSorting=false;
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (stopSorting) return;
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          drawBars(j,j+1);
          await sleep(300);
          while(isPaused){
            if(stopSorting)return;
          await sleep(300);
          }
        }
      }
    }
  }
async function selectionSort() {
  stopSorting=false;
    for (let i = 0; i < arr.length - 1; i++) {
        // assume first unsorted element is smallest
        let minIndex = i;
        // find the smallest element
        for (let j = i + 1; j < arr.length; j++) {
          if(stopSorting) return;
            // show comparison
            drawBars(minIndex, j);
            await sleep(300);

            while(isPaused){
              if(stopSorting)return;
              await sleep(300);
            }
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        // swap smallest with current position
        if (minIndex !== i) {
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
            drawBars(i, minIndex);
            await sleep(100);
            while(isPaused){
              if(stopSorting)return;
              await sleep(100);
            }
        }
    }
  }
//
async function insertionSort() {
  stopSorting = false;   // allow this sort to run
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    // shift elements to the right
    while (j >= 0 && arr[j] > key) {
      if (stopSorting) return;   // 🛑 stop immediately
      arr[j + 1] = arr[j];
      drawBars(j, j + 1);
      await sleep(300);
      // pause support
      while (isPaused) {
        if (stopSorting) return;
        await sleep(100);
      }
      j--;
    }
    // insert key in correct position
    arr[j + 1] = key;
    drawBars(j + 1, i);
    await sleep(300);
    while (isPaused) {
      if (stopSorting) return;
      await sleep(100);
    }
  }
  // final clean render
  drawBars();
}
async function mergeSort() {
  stopSorting = false;
  await mergeSortHelper(0, arr.length - 1);
  drawBars();
}
async function mergeSortHelper(left, right) {
  if (left >= right) return;
  if (stopSorting) return;
  const mid = Math.floor((left + right) / 2);
  await mergeSortHelper(left, mid);
  await mergeSortHelper(mid + 1, right);
  await merge(left, mid, right);
}
async function merge(left, mid, right) {
  let temp = [];
  let i = left;
  let j = mid + 1;
  while (i <= mid && j <= right) {
    if (stopSorting) return;

    if (arr[i] <= arr[j]) temp.push(arr[i++]);
    else temp.push(arr[j++]);
  }
  while (i <= mid) temp.push(arr[i++]);
  while (j <= right) temp.push(arr[j++]);
  for (let k = 0; k < temp.length; k++) {
    if (stopSorting) return;
    arr[left + k] = temp[k];
    drawBars(i,j);
    await sleep(300);
    while (isPaused) {
      if (stopSorting) return;
      await sleep(100);
    }
  }
}

// MAIN QUICK SORT
async function quickSort() {
  stopSorting = false;
  await quickSortHelper(0, arr.length - 1);
  drawBars();
}
// QUICK SORT HELPER
async function quickSortHelper(low, high) {
  if (stopSorting) return;
  if (low < high) {
    let pi = await partition(low, high);
    await quickSortHelper(low, pi - 1);
    await quickSortHelper(pi + 1, high);
  }
}
// PARTITION FUNCTION
async function partition(low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (stopSorting) return high;
    while (isPaused) {
      if (stopSorting) return high;
      await sleep(100);
    }
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      drawBars(i, j);        // ✅ same style as others
      await sleep(300);
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  drawBars(i + 1, high);
  await sleep(300);
  return i + 1;
}


