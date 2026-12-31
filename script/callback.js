/*
function fetchData (callback){
  //simulating Async opertaion//
  setTimeout(()=>{
    const data = 'Sample Data';
    callback(data); // executes after 1 sec delay//
  }, 1000);
}

function processData(data){
  console.log('Processing:', data)
}
//called with processData as arguement//
fetchData(processData);


function greet(name, callback){
    console.log(`Hello, ${name}`);
    callback();
  }
function sayGoodbye(){
  console.log('Goodbye');
}
greet('Teresa', sayGoodbye);


function callbackFunc() {
    console.log('Executed last cos its an Async code.');
  }
  setTimeout(callbackFunc, 2000);
  console.log('Executed first');
  console.log('Executed second');
  */

const word = 'enola';
function reverseCallback() {
  const result = word.split('').reverse().join('');
  console.log(`The string is reversed: "${result}"`)
  console.log('Executed last cos of asynchronous code');
}
setTimeout(reverseCallback, 1500);
console.log('Execute first'); 
