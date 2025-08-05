class company{
    constructor(firstname){
        this.firstname = firstname
    }
    printmyname(){
        console.log('print my name is '+this.firstname);
        
    }
    getmyname(){
        console.log('print my name is '+this.firstname);
        
    }
}
const companyobject = new company('Raman');
companyobject.printmyname();
companyobject.getmyname();