var addressDetails = {
    city: "Khambhat",
    pincode: 388620,
    street: 'Shree mali ni vadi pase , vadavasudev ni pod'
};
var PersonInfo = {
    firstName: "Raj",
    lastName: "Rana",
    age: 21,
    contactNumber: ['+917046192318', '+919537523978'],
    AddressDetails: addressDetails,
    getFullName: function () {
        return " ".concat(this.firstName, " ").concat(this.lastName, " ");
    },
    getFullAddress: function () {
        var _a, _b, _c;
        return " ".concat((_a = this.AddressDetails) === null || _a === void 0 ? void 0 : _a.city, ", ").concat((_b = this.AddressDetails) === null || _b === void 0 ? void 0 : _b.street, ", ").concat((_c = this.AddressDetails) === null || _c === void 0 ? void 0 : _c.pincode, " ");
    }
};
console.log(PersonInfo.getFullName());
console.log(PersonInfo.getFullAddress());
