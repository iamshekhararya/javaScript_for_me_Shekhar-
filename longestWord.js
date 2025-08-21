function Findlongestvalue (str){
    const words = str.split(" ");
    let longestword = "";
    for(let word of words){
        if(word.length > longestword.length){
            longestword = word;
        }
    }
    return longestword;
}

const input = "i am a java Devloper and i am a very passinated about my profession ";
console.log(Findlongestvalue(input));



