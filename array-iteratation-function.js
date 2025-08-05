let x=[25,65,455,12,45,15];
x.forEach((value,index,array)=>{
    console.log(value,index,array);
})

console.log(x.map((value)=>{
      return value*2;
}));
console.log(x.filter((value)=>{
    return value<10;
}));
console.log(x.reduce((total,value)=>{
       return total = total+value;
}));


