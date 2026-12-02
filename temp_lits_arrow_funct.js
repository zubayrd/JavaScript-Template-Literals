// TODO: Create a multiline string using template literals
const name = "Zubayr";
const role = "Frontend Developer";

const welcomeMessage = `Hello, ${name}!
Welcome to the team as our new ${role}.
We are excited to see what you build.`


// TODO: Create a function that uses template literals for HTML generation
const createUserCard = (name, gender, age) => {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p class="gender">${gender}</p>
      <p class="age">${age}</p>
    </div>
  `;
};


// TODO: Convert regular functions to arrow functions

// Regular function:
// function getGreeting() {
//   return "Welcome back!";
// }

// Converted arrow function:
const getGreeting = () => "Welcome back!";



// TODO: Use arrow functions with array methods

const products = [
  { name: "Laptop", price: 12000, inStock: true },
  { name: "Mouse", price: 250, inStock: true },
  { name: "Monitor", price: 3000, inStock: false },
  { name: "Keyboard", price: 750, inStock: true }
];

const availableProducts = products.filter(item => item.inStock);

const productSummaries = availableProducts.map(
  item => `${item.name}: R${item.price}`
);

const totalStockValue = availableProducts.reduce(
  (sum, item) => sum + item.price, 
  0
);

console.log(welcomeMessage);
console.log(createUserCard("Zubayr", "Male", 23));
console.log(getGreeting());
console.log(productSummaries);
console.log(`Total Value: R${totalStockValue}`);
