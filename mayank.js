function number(n){
    if(n>=0 && n<=10){
        n=n+1;
        console.log(n);
        number(n);
    }
}
let n=0;
number(n);