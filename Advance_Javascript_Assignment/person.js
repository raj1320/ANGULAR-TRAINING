const person1={
firstName : "Rana",
lastName : "Raj",
fullName : function(prifix,suffix){
    console.log(` ${prifix} ${this.firstName} ${this.lastName} ${suffix}`)
}
}

const person2={
firstName : "Vadher",
lastName : "Ravi",
}

person1.fullName.apply(person2,["shree","Kumar"]);
person1.fullName.call(person2,"Mr.","Sir");
const test = person1.fullName.bind(person2);
test("Dr.","PhD");