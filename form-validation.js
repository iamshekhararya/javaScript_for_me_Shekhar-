
let username = "Suresh kumar";
userexpression = /^[a-z A-Z]+$/;
let email ="sureshkumar@123";
emailexpression = /^[a-z0-9@]+$/;
let age = '16'
ageexpression = /^[0-9]{2}$/;

if(age.match(ageexpression)){
    console.log('Matched');
    
}
else{
    console.log('Unmatched')
}


if (username.match(userexpression)) {
    console.log('Matched')
    
}else{
    console.log('Unmatched')
}

if (email.match(emailexpression)) {
    console.log('Matched')
    
}else{
    console.log('Unmatched')
}