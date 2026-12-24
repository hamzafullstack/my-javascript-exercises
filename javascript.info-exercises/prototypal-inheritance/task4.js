/* Why are both hamsters full?
importance: 5
We have two hamsters: speedy and lazy inheriting from the general hamster object.

When we feed one of them, the other one is also full. Why? How can we fix it? */

let hamster = {
  stomach: [],

  eat(food) {
    this.stomach.push(food);
  }
};

let speedy = {
  __proto__: hamster
};

let lazy = {
  __proto__: hamster
};

// This one found the food
speedy.eat("apple");
console.log(speedy.stomach ); // apple

// This one also has it, why? fix please.
console.log(lazy.stomach ); // apple

/* 
this is sound tricky but it's not
both objects inherit eat prototype from hamster and eat method has a parameter food 
speedy eat() because speedy inherit it from hamster and lazy also has the inherit so both get eat whoever found what...
because all hamsters share the single stomach.. 

note: its kinda tricky:-->> read javascript.info solution from here 
https://javascript.info/prototype-inheritance#why-are-both-hamsters-full
*/