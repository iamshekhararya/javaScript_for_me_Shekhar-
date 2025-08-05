// //Pass by value
// function Addmynumber(a,b){
//  c = a+b;
//  console.log(c)
// }

// //Addmynumber(5,6);

// function Addmynumber1(e,f=10){
//     c = e+f;
//     console.log(c)
//    }
//    a=21;
//    b=44;
//   // Addmynumber1(a);

//    function Addmynumberreturn(e,f=10){
//     c = e+f;
//      return(c)
//    }
//    a=21;
//    b=44;
//    console.log(Addmynumberreturn(a));

// pass bt vlaue
// function passbyvalue(e,f){
//     console.log(e,f);
//     temp = e;
//     e = f;
//     f = temp;
//     console.log(e,f);
// }

// a = 21;
// b = 44;
// passbyvalue(a,b);
// pass by refrence 
function passbyrefrence(x){
    temp = x.a;
    x.a = x.b;
    x.b = temp;
    return(x)
}
 var x ={ 'a':'5','b':'25'};
  console.log(x)
  console.log(passbyrefrence(x));


   