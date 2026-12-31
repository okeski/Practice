const run = true;
if (run) {
  console.log('we made it')
};
 
const isRainy = true;
if (isRainy) {
  console.log('Its really rainy');
}                                                                                                                                             if(true) {
  console.log('we made it');
}      

let subscribed = false;
if(!subscribed === true) {
  console.log('thanks');
}

let score = 100;
if(score > 50) {
  console.log('You have a very high score.... Awsome!');
}

let directFlight = true;
const getTicket = directFlight === true;
if(getTicket) {
  console.log('thanks ma');
}

let dest = 'venice';
if(dest) {
  console.log('see You');
}

const array = ['make dinner', 'wash dishes', 'watch youtube'];
array.forEach(value => {
    if(value === 'wash dishes') {
        return;
    }
    console.log(value);
});