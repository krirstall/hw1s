

const grades = [5, 3, 4, 5, 2, 5, 4];

const sum = grades.reduce((a, b) => a + b, 0);
const average = sum / grades.length;
const countFive = grades.filter(grade => grade === 5).length;

console.log("Средняя оценка:", average);
console.log("Количество пятёрок:", countFive);


const words = ["apple", "cat", "banana", "dog", "orange", "book"];

const result = words
    .filter(word => word.length > 4)
    .map(word => word.toUpperCase());

console.log(result);


const title = document.querySelector("h1");

title.textContent = "Добро пожаловать на мою страницу!";

document.body.style.backgroundColor = "lightblue";