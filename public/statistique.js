console.log(dataGenre);
console.log(dataadresse);


fetch('../statistique/type')
  .then(res => res.json())
  .then(dataGenre => console.log(dataGenre));

fetch('../statistique/region')
  .then(res => res.json())
  .then(dataadresse => console.log(dataadresse));
