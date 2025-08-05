function printmyname(name){
    console.log(name);
    
}
// function main() {
//     printmyname('Akash')
// }
// main();
function main(name,cb) {
    cb(name)
}
// main('Akash',printmyname)

//Async and await

function first() {
    setTimeout(() => {
        console.log('first');
    },3000);
}
function second() {
    console.log('second');
}
function third() {
    console.log('third');
    
}
// first()
// second()
// third()


//promise
let promiseobject = new Promise((resolve , reject)=>{
    a=45;
    if (a>30) {
        resolve('Task completed')
    }else{
        reject('task panding')
    }
})
promiseobject.then((resolve)=>{
     console.log(resolve);
}).catch((reject)=>{
    console.log(reject);
})
