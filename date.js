// function first(sec , mint , hours) {
//     if (sec == 60) {
//         mint = mint+1;
//         return sec = 0
        
//     }else if (mint==60){
//         hours = hours+1;
//         return mint = 0;
//     }else if(hours == 60) {
//        hours = hours+1;
//     }
// }
var hours = 0;
var mint = 0;
var sec = 0;

setInterval(()=>{
console.log(hours,mint,sec);
if (sec < 59) {
    sec++;
}else if(mint <59){
    sec = 0;
    mint = mint+1;
}else if(hours < 11){
    mint = 0;
    hours = hours+1;
}else{
    hours = 0;
}
},1000)