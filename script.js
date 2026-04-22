const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

const cars = [
  { name: "Golf", type: "Hatchback", make: "VW", img: "golf.webp" },
  { name: "Corolla", type: "Sedan", make: "Toyota", img: "toyota.webp" },
  { name: "A4", type: "Sedan", make: "Audi", img: "audi.webp" },
  { name: "320i", type: "Sedan", make: "BMW", img: "bmw.webp" },
  { name: "C-Class", type: "Sedan", make: "Benz", img: "benz.webp" },
  { name: "Cabriolet", type: "Convertible", make: "Ford", img: "ford.webp" },
  //MY CARS
  { name: "Hilux", type: "Bakkie", make: "Toyota", img: "toyotahilux.webp" },
  { name: "Mustang", type: "Sports Car", make: "Ford", img: "mustang.webp" }
];
let correct = 0;
let total = 0;
let currentCar = null;

const makeList = document.getElementById("make-list");
carMakes.forEach(make => {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  makeList.appendChild(option);
});

function getRandomCar() {
  return cars[Math.floor(Math.random() * cars.length)];
}

function showCar(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;

  const img = document.getElementById("car-img");
  img.src = car.img;              
  img.classList.remove("hidden");
}

function initGame() {
  currentCar = getRandomCar();
  showCar(currentCar);
  document.getElementById("guess-btn").classList.remove("disabled");
}

initGame();

document.getElementById("guess-btn").addEventListener("click", () => {

  document.getElementById("guess-btn").classList.add("disabled");

  const selectedMake = makeList.value;
  total++;
  if (selectedMake === currentCar.make) {
    correct++;
  }

  document.getElementById("correct").textContent = correct;
  document.getElementById("total").textContent = total;

  currentCar = getRandomCar();
  showCar(currentCar);


  document.getElementById("guess-btn").classList.remove("disabled");
});