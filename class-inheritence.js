class Fan {
    constructor(companyname,model){
        this.companyname = companyname;
        this.model = model;
       
    }
    Router(){
     console.log(`first`);
     
    }
}

class three extends Fan{
    constructor(one,two,three,companyname,model){
     super(companyname,model);
     this.one = one;
     this.two = two;
     this. three = three ;
    }

    first(){
        console.log(`second`);
    }

}

class fourtBlid extends three{
    constructor(one,two,three,four,companyname,model){
        super(one,two,three,companyname,model);
        this.four = four;
    }
    fourth(){
        console.log(`third`);
    }
}

const fourtBlidObject = new fourtBlid('One','Two','three','fourth','baja','456');
fourtBlidObject.fourth();