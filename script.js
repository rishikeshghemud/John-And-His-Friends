/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((x) => {
    if (x.profession === "developer") {
      console.log(
        `id : ${x.id}, Name : ${x.name}, Age : ${x.age}, Profession : ${x.profession}`
      );
    }
  });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((x) => {
    if (x.profession === 'developer') {
      console.log(
        `id : ${x.id}, Name : ${x.name}, Age : ${x.age}, Profession : ${x.profession}`
      );
    }
  })
}

function addData() {
  //Write your code here, just console.log
  const obj = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  }

  arr.push(obj);

  arr.map((x) => {
    console.log(
      `id : ${x.id}, Name : ${x.name}, Age : ${x.age}, Profession : ${x.profession}`
    )
  })
}

function removeAdmin() {
  //Write your code here, just console.log
  const newArr = arr.filter(x => x.profession !== "admin");

  newArr.map((i) =>
    console.log(
      `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
    )
  );
}

function concatenateArray() {
  //Write your code here, just console.log

  let arr2 = [
    { id: 4, name: "dave", age: "21", profession: "tester" },
    { id: 5, name: "mark", age: "22", profession: "developer" },
    { id: 6, name: "evan", age: "23", profession: "UI designer" },
  ];

  const concatenatedArr = arr.concat(arr2);
  
  concatenatedArr.map((i) =>
    console.log(
      `id : ${i.id}, Name : ${i.name}, Age : ${i.age}, Profession : ${i.profession}`
    )
  );
}
