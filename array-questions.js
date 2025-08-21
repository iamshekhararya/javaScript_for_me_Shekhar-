let arr = [1,2,5,0,8,6,5,0 ,6,8,1,3,2,5];

// find maximum number in array

let max = arr[0];
for(let i = 0; i < arr.length; i++){
    for (let j = 0; j < arr.length; j++) {
        if(arr[i] > max){
            max = arr[i];
        }
    }
}
console.log("largest:" +max);


// Reverse in array -----

let reverse = [];
for(let i = arr.length; i--;){
    reverse.push(arr[i]);
}
console.log( " Reversed : " +reverse);


// Not duplicate in array ----->

let unique = [];

for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < unique.length; j++) {
        if (arr[i] === unique[j]) {
            found = true;
            break;
        }
    }
    if (!found) {
        unique.push(arr[i]);
    }
}

console.log("Unique Array:", unique);



// second largest number

let first = -Infinity;
let second = - Infinity;

for(let i = 0; i < arr.length; i++){
    if (arr[i] > first) {
        second = first;
        first = arr[i];
    }else if(arr[i] > second && arr[i] != first){
        second = arr[i];
    }
}
console.log("second largest value: " +second);


//push zero in last index

let result = [];
for(let i = 0; i < arr.length; i++){
    if(arr[i] !== 0){
        result.push(arr[i]);
    }
}

while(result.length < arr.length){
    result.push(0);
}
console.log("After moving Zero:" ,result);
