//1-vazifa
console.log("1-vazifa start");
const stu = {
    name: "Ali",
    age: 538,
    birth_date: new Date(new Date().getFullYear() - 538),
    phone_number: "+998766554334",
};
const favorite_fruits = [
    "olma",
    "banan",
    "abrikos",
    "granat",
    "uzum",
];
var isLearning;
(function (isLearning) {
    isLearning["true"] = "oqiydi";
    isLearning["false"] = "oqiymidi";
})(isLearning || (isLearning = {}));
const info = ["Umar", 44, isLearning.true];
const h1 = {
    name: "Vali",
    age: 23,
    isStudent: true,
};
const h2 = {
    name: "Vali",
    age: 23,
    isStudent: true,
};
const h3 = {
    name: "Vali",
    age: 23,
    isStudent: true,
};
function responseToId(Id) {
    if (typeof Id === "string")
        return "Id string";
    if (typeof Id === "number")
        return "Id number";
    return "Nimadur hato";
}
const res1 = responseToId("11");
const res2 = responseToId(9);
console.table(stu);
console.log("=======");
console.log(favorite_fruits);
console.log("=======");
console.table(info);
console.log("=======");
console.table(h1);
console.table(h2);
console.table(h3);
console.log("=======");
console.log(res1);
console.log(res2);
console.log("1-vazifa end");
export {};
//# sourceMappingURL=main.js.map