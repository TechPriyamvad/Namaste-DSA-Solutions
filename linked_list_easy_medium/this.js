//  console.log(this);
//  console.log(globalThis);

// "use strict";
function show(){
    console.log(this);
}

let obj1 = {
    name: "obj1",
    show: show
}

obj1.show();

let obj2={
    name: "obj2",
    show: show
}

obj2.show();

let obj3 = {
    __proto__: obj1,
    name:"obj3"
}

obj3.show();

function callback(){
    // "use strict"
    console.log(this);
}

[1,2,3].forEach(callback, obj1)

const globalObject = this; // In a module, this will be undefined, but in a non-strict function, it will be the global object
const obj = { name: "obj" };
let obj4={
    name: "obj4",
    display: function(){
        foo = () => console.log(this);
        foo();
    }
}

obj4.display();

function C(){
    this.value=42
}

let cObj = new C();
// console.log(typeof cObj);

console.log(cObj.value); // 42

let obj5 = {
    value:100,
}

obj5 = cObj
console.log(obj5.value);

const obj6 = {
  getThisGetter() {
    const getter = () => this;
    return getter;
  },
};
const fn = obj6.getThisGetter();
console.log("fn===obj6 => ",fn() === obj6); // true

// Attempt to set this using call
// console.log(foo.call(obj) === globalObject); // true

// // Attempt to set this using bind
// const boundFoo = foo.bind(obj);
// console.log(boundFoo() === globalObject); // true