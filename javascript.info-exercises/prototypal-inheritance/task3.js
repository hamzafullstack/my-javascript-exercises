/* Where does it write?
importance: 5
We have rabbit inheriting from animal.

If we call rabbit.eat(), which object receives the full property: animal or rabbit? */

let animal = {
  eat() {
    this.full = true;
  }
};

let rabbit = {
  __proto__: animal
};

rabbit.eat();

/* 
Rabbit..
Because  the this is an object before the dot, 
https://www.w3schools.com/js/js_this.asp
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this
*/