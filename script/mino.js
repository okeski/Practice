let lyric = 'I want to hold your h';
for(i =0; i<1; i++){
  lyric += 'a';
}
lyric += 'nd';
console.log(lyric);

const generes = ['comedy', 'fantasy'];
generes.push('Action');
console.log(generes);

const places = ['new York', 'Tokyo', 'Hawaii'];
const retirement = places[2];
console.log('You should visit ' + retirement + '.');

const siblings = ['Jon', 'Jess', 'Jen', 'Jarod'];
const add = siblings.push('Jacob');
const middleChild = siblings[2];
/*
const middleChild = siblings[Math.floor(siblings.length/2)]; */
console.log(`The middle child is ${middleChild}`); 

const todos = ['study', 'chores', 'meditate'];
const remove = todos.pop();
const leftTodo = todos.length;
console.log(`You have ${leftTodo} items left to do.`);