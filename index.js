// Завдання 1. Інформація про фільм
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  details: {
    genre: "Sci-Fi",
    duration: 148,
    rating: 8.8,
  },
};

const { title, director, year } = movie;
console.log(title, director, year);

const { director: directorName } = movie;
console.log(directorName);

const {
  details: { genre, rating },
} = movie;
console.log(genre, rating);

const { country = "Unknown" } = movie;
console.log(country);

// Завдання 2. Робота з масивами та Spread
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const tools = ["Git", ...fullStack, "Docker"];
console.log(tools);

frontend.push(...backend);
console.log(frontend);

// Завдання 3. Rest та деструктуризація
const order = {
  id: 105,
  customer: "Olha",
  product: "Laptop",
  price: 1200,
  discount: 100,
  status: "completed",
  delivery: "Nova Poshta",
};

const { id, customer, product, ...additionalInfo } = order;
console.log(id, customer, product);
console.log(additionalInfo);

function calculateTotal(...numbers) {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

console.log(calculateTotal(3));
console.log(calculateTotal(1, 2, 3));
console.log(calculateTotal(50, 60, 70, 80));

// Завдання 4. Arrow Functions
const calculateDiscount = (price, discount) => price - (price * discount) / 100;
console.log(calculateDiscount(5000, 10));
console.log(calculateDiscount(200, 5));
console.log(calculateDiscount(2500, 30));

const getInitials = (firstName, lastName) =>
  firstName[0] + "." + lastName[0] + ".";
console.log(getInitials("Tetiana", "Serekbasan"));
console.log(getInitials("Anna", "Shevchenko"));
console.log(getInitials("Ivan", "Petrenko"));

const createUser = (name, age, city) => ({ name, age, city });
console.log(createUser("Olha", 25, "Kyiv"));
console.log(createUser("Tetiana", 18, "Odesa"));
console.log(createUser("Natalya", 30, "Dnipro"));

// Завдання 5. Callback Functions
function checkTemperature(temperature, onHot, onCold) {
  if (temperature >= 25) {
    onHot();
  } else {
    onCold();
  }
}

function showHotMessage() {
  console.log("It is hot outside!");
}

function showColdMessage() {
  console.log("It is cold outside!");
}

checkTemperature(25, showHotMessage, showColdMessage);
checkTemperature(30, showHotMessage, showColdMessage);
checkTemperature(-5, showHotMessage, showColdMessage);

checkTemperature(
  27,
  function () {
    console.log("The weather is hot!");
  },
  function () {
    console.log("The weather is cold!");
  },
);

checkTemperature(
  0,
  function () {
    console.log("Very warm today!");
  },
  function () {
    console.log("Dress warmly!");
  },
);
