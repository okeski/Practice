const speak = function () {
  console.log(this.sound + "! My name is " + this .name + "!");
}

const cat = {
  sound: 'Miaow',
  name: 'Mittens',
  speak: speak
};

cat.speak();

const pig = {
  sound: 'Oink',
  name: 'Charlie',
  speak: speak
}

pig.speak();

const horse = {
  sound: 'Niegh',
  name: 'Marie',
  speak: speak
}

horse.speak();