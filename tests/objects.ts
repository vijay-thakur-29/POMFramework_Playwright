//import {isExportAssignment} from "typescript";
import data from '../testdata/login.json'
import dd from '../testdata/dd.json'

//object : is a collection of key: value pair inside the {}. Key inside the object 
// will be stored in the form of string internally

//JSON full form : Javascript Object Notation

const Human=
{
name: "Rahul",
age: 20,
address: "Delhi"

}

//To get the value from object 1st way
//objName.key
console.log(Human.name);

//2nd way
//objname[key]

console.log(Human["age"]);
console.log(Human.age);

//To run the command
//tsx tests/objects.ts

console.log(data);
//console.log(data[1].email)

for(let data of dd)
{
   console.log(data.email);
}


