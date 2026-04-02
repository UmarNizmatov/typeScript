//1-vazifa
console.log("1-vazifa start");
type StudentInfo = {
  name: string;
  age: number;
  birth_date: Date;
  phone_number: string;
};

const stu: StudentInfo = {
  name: "Ali",
  age: 538,
  birth_date: new Date(new Date().getFullYear() - 538),
  phone_number: "+998766554334",
};
const favorite_fruits: string[] = [
  "olma",
  "banan",
  "abrikos",
  "granat",
  "uzum",
];
enum isLearning {
  true = "oqiydi",
  false = "oqiymidi",
}
const info: [string, number, isLearning] = ["Umar", 44, isLearning.true];
type isStudent = {
  isStudent: boolean;
};
type human = {
  name: string;
  age: number;
} & isStudent;
const h1: human = {
  name: "Vali",
  age: 23,
  isStudent: true,
};
const h2: human = {
  name: "Vali",
  age: 23,
  isStudent: true,
};
const h3: human = {
  name: "Vali",
  age: 23,
  isStudent: true,
};
function responseToId(Id: string | number): string | number {
  if (typeof Id === "string") return "Id string";
  if (typeof Id === "number") return "Id number";
  return "Nimadur hato";
}
const res1 = responseToId("11");
const res2 = responseToId(9);
console.table(stu)
console.log("=======")
console.log(favorite_fruits)
console.log("=======")
console.table(info)
console.log("=======")
console.table(h1)
console.table(h2)
console.table(h3)
console.log("=======")
console.log(res1)
console.log(res2)
console.log("1-vazifa end");
