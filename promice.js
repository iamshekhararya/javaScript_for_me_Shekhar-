
// const mypromise = new Promise((resolve, reject) => {

//         setTimeout(()=>{
//         const randomNum = Math.floor(Math.random()*10);
//         if(randomNum<5){
//             resolve(`succcess ! Random number : ${randomNum}`);
//         }else{
//             reject(`Error! Random Number :${randomNum}`);
//         }
//     },1000)
    
// })

// let str = "123321";
// let n = str.length;
// function checkPlaindrom ( str,n){
//     for(let i = 0; i < n; i++){
//         if( str[i] != str[n-1-i]){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(checkPlaindrom(str,n));
// console.log(str);


// let input = "i love javascript";

// function checklongestword(str){
//     let words = str.split(" ");
//     let longestword = " ";
//     for( let word of words){
//         if(word.length > longestword.length){
//             longestword = word;
//         }
//     }
//     return longestword;
// }

// console.log(checklongestword(input));


function fibo(n){
    let a = 0; 
    let b = 1;
    for(let i = 0; i<n; i++){
        console.log(a);
        const next = a + b;
        a = b;
        b = next;
    }
}
fibo(10);

