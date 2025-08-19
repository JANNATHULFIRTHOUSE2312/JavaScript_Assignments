function* generateID() {
  let id = 1;
  while (true) {
    yield `U${String(id).padStart(3, '0')}`;
    id++;
  }
}

const idGen = generateID();

console.log(idGen.next().value);
console.log(idGen.next().value); 
console.log(idGen.next().value); 
