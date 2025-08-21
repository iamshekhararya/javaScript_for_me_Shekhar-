let arr = [1,2,3,5,8,0,2,5,0,8,0,0,0,0,4,5,8,4];

//largest value in array
let max = arr[0];
for(let i =0; i <arr.length; i++){
    for (let j = 0; j < arr.length; j++) {
      if(arr[i]>max){
        max = arr[i];
      }   
    }
}
console.log("Maximun number :" ,max);


// minum number in array 

let min = [0];
for(let i = 0; i<arr.length; i++){
    for(let j = 0; j<arr.length; j++){
        if(arr[i] < min){
            min = arr[i];
            min.push(arr[i]);
        }
    }
}
console.log("Minimum value of array:" ,min);

// reverse array 

let reverse = [];
 for( let i = arr.length; i--;){
    reverse.push(arr[i]);
 }
 console.log("Reversed array:", reverse);
 
 //Remove duplicate values in array
 let unique = [];
  for(let i = 0; i < arr.length; i++){
    let found = false;
    for(let j = 0; j < unique.length; j++){
        if( arr [i] === unique[j]){
            found = true;
            break;
        }
    }
    if(!found){
        unique.push(arr[i]);
    }
  }
  console.log("REmove Duplicte values in array :" ,unique);
  
  //Ascending order in array

  for(let i = 0; i < arr.length; i++){
    for(let j = 0; j <arr.length; j++){
        if(arr[i] < arr[j]){
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
  }
  console.log(arr);
  
  //Descending order in array

  for(let i= 0; i < arr.length; i++){
    for( let j = 0; j<arr.length; j++){
        if(arr[i] > arr[j]){
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
  }
  console.log(arr);
  
  // Find the second largest number in an array

  let first = -Infinity;
  let second = -Infinity;

  for(let i = 0; i< arr.length; i++){
    for(let j =0; j < arr.length; j++){
        if(arr[i] > first){
            second = first;
            first = arr[i];
        }else if(arr[i] > second && arr[i] !== first){
            second = arr[i];
        }
    }
  }
  console.log("Second largest number in array :" ,second);
  
  //push zero in last index

  let result = [];
  for(let i = 0; i < arr.length; i++ ){
    if(arr[i] !== 0){
        result.push(arr[i]);
    }
  }
  while(result.length < arr.length){
    result.push(0);
  }
  console.log(result);
  