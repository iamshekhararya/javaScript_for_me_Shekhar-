try {
    let a = 10;
    console.log(a);
    throw new Error("this is my custom error");
    
} catch (error) {
    console.log(error.message);
    
}finally{
    console.log('This is finally');
    
}