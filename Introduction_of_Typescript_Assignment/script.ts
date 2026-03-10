interface Address{
    city : string,
    pincode : number,
    street : string
}


interface Person {
    firstName : string,
    lastName : string,
    age : number,
    contactNumber : string[],
    AddressDetails : Address,
    getFullName : Function,
    getFullAddress : Function
} 

const addressDetails : Address = {
    city : "Khambhat",
    pincode : 388620,
    street : 'Shree mali ni vadi pase , vadavasudev ni pod'
}


const PersonInfo : Person={
    firstName : "Raj",
    lastName : "Rana",
    age : 21,
    contactNumber : ['+917046192318','+919537523978'] ,
    AddressDetails : addressDetails,
    getFullName : function():string{
       return ` ${this.firstName} ${this.lastName} `;
    },
    getFullAddress : function():string{
       return ` ${this.AddressDetails?.city}, ${this.AddressDetails?.street}, ${this.AddressDetails?.pincode} `;
    }
}

console.log(PersonInfo.getFullName());
console.log(PersonInfo.getFullAddress());

