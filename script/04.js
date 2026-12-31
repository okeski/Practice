function displayItem() {
  const el = document.getElementsByClassName('urgent');
  const p = document.querySelector('p');
  p.innerText = el[0].innerHTML;
} 