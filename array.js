// let x = [10,20,30,40,50]
// console.log(x)
// console.log(x[2])
// x[5] = 66
// console.log(x)


// console.log("using for in loop ")

// for(let a in x){
//     console.log(x[a]);
// }
// console.log("using for loop ")

// for(i=0; i<x.length; i++){
//     console.log(x[i]);
// }

// z=Array;
// y =[];
// y[0]=5;
// y[1]=5;
// y[2]=5;
// y[3]=5;
// y[4]=5;
// y[7]=5;
// y[8]=5;
// console.log(y);

// y = [];
// z = Array()
// y[0] = 34;
// y[1] = 55;
// y[2] = 334;
// y[3]= 99;
// y[4] = 65;
// //console.log(y)
// for(i=0;i<= 4; i++){
//     //console.log(y[i])
// }

// for(x in y){
//     console.log(y[x])
// }
// for(x of y){
// //     console.log(x)
// // }


 for(let i=1; i<=10; i++){
    if(i/2!=0) {
    console.log(i);
    }
    else if(i/2==0) {
        console.log(i);
    }
  }
  let x = [10,20,30,40,50]
//console.log(x)
//console.log(x[2])
x[5] = 66
//console.log(x)
for(i=0;i<5;i++){
    //console.log(x[i])
}

y = [];
z = Array()
y[0] = 34;
y[1] = 55;
y[2] = 334;
y[3]= 99;
y[4] = 65;
//console.log(y)
for(i=0;i<= 4; i++){
    //console.log(y[i])
}

for(x in y){
    //console.log(y[x])
}
for(x of y){
    //console.log(x)
}
console.log(y)
console.log(y.length)
console.log(y.toString())
console.log(y.pop())
console.log(y)
console.log(y.push(21,22))
console.log(y)
console.log(y.shift())
console.log(y)
console.log(y.unshift(55,78))
console.log(y)
console.log(y.splice(3,0,111,555))
console.log(y)
console.log(y.slice(2,4))
x=[222,333]
console.log(y.concat(x))


// my Array --->

let myarray = [21,34,45,67,87,67,34,67,56]
console.log(myarray.indexOf(67))
console.log(myarray.lastIndexOf(67))
console.log(myarray.includes(57))

console.log(myarray.find((value)=>{
   if(value > 40){
    console.log(value)
   }
}))

console.log(myarray.sort());
console.log(myarray.reverse());

myarray.forEach((value,index,array)=>{

console.log(value,index, array)


})


console.log(myarray.map((value)=>{
    return value*2
}));