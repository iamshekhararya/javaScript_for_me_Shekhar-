// let myarray = ["hellow","how","are","you"]
// console.log(myarray[0])
// let mystring = "  hello how are you   "
// let mystring2 = "welcome"
// let mystring3 = "  wonderful"
// console.log(mystring[0])
// console.log(mystring.trimStart().length)
// console.log(mystring.trimEnd().length)
// console.log(mystring.trim().length)
// console.log(mystring.padStart(25,'.'))
// console.log(mystring.padEnd(25,'.'))
// console.log(mystring.concat(mystring2,mystring3))
// console.log(mystring,mystring2,mystring3)

//  let mystring = "hellow word"
//  let mystring2 = " welcome"
//  for(i=0; i<mystring.length;i++){
//     if(i==6){
//       //  console.log('welcome')
//     }
//  }

//  for(i=0; i<mystring.length;i++){
//    // console.log(mystring[i]);
//     if(i==6){
//         for(j=0;j<mystring2.length;j++){
//      //        console.log(mystring2[j]);
//         }
//     }
//  }
//  // this is arrow funtion
//  ()=>{

    
//  }


 // task question

// let myarray = [32,45,12,56,38,5,8,2]
// console.log(myarray)
// myarray[myarray.length]= 666;
// console.log(myarray)

// // [32,45,12,56,38,5,8,2,666]

// for(i=myarray.length;i>4;i--){
//     myarray[i] = myarray[i-1]
// }
// myarray[4] = 99;
// console.log(myarray)


let mystring = "hellow word"
for(i=mystring.length; i>6;i--){
   mystring[i] = mystring[i-1]
}
mystring[6] = 'welcome';
console.log(mystring);


let mystring4 = `welcome
how
are you
`
console.log(mystring4)