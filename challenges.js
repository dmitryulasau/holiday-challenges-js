/*
HOLIDAY BREAK: JAVASCRIPT CHALLENGES
Complete each function. Work from top to bottom; later challenges combine earlier skills.
Run with Node.js: node challenges.js
*/

"use strict";
import { avatarCharacters } from "./avatar-characters.js";

// EASY
// 1. Greeting: Return "Welcome back, NAME!" using the name provided.
function greeting(name) {
  return `Welcome back, ${name}!`;
}

// 2. Temperature: Convert Celsius to Fahrenheit. Formula: (C * 9/5) + 32.
function toFahrenheit(celsius) {
  let result = (celsius * 9) / 5 + 32;
  return result;
}

// 3. Even or Odd: Return "even" or "odd" for a whole number.
function evenOrOdd(number) {
  return number % 2 === 0 ? "even" : "odd";
}

// 4. Count Vowels: Return the number of vowels (a, e, i, o, u) in a string.
// Treat uppercase and lowercase letters the same.
function countVowels(word) {
  const newWord = word.toLowerCase();
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  for (let i = 0; i < newWord.length; i++) {
    if (vowels.includes(newWord[i])) {
      count++;
    }
  }

  return count;
}

// 5. Find the Highest: Return the largest number in an array.
// Assume the array contains at least one number.
function highestNumber(numbers) {
  let max = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }

  return max;
}

// MEDIUM
// 6. Remove Duplicates: Return a new array containing each value only once.
// Keep the original order.
function removeDuplicates(items) {
  const result = [];
  for (let i = 0; i < items.length; i++) {
    if (!result.includes(items[i])) {
      result.push(items[i]);
    }
  }

  return result;
}

// 7. Word Counter: Return an object whose keys are words and values are
// the number of times each word appears. Ignore letter case and punctuation.
function wordCount(sentence) {
  let cleanSentence = sentence.toLowerCase().split(/\s+/);
  let result = {};

  for (const word of cleanSentence) {
    let cleanWord = word.replace(/[^\w]/g, "");
    if (Object.hasOwn(result, cleanWord)) {
      result[cleanWord]++;
    } else {
      result[cleanWord] = 1;
    }
  }

  return result;
}

// 8. Student Average: Given an array of scores, return the average.
// Return 0 for an empty array.
function averageScore(scores) {
  if (scores.length === 0) return 0;

  let count = scores.length;
  return scores.reduce((acc, current) => acc + current, 0) / count;
}

// 9. Movie Filter: Given an array of movie objects with title and rating,
// return only movies with a rating of 8 or higher.
function highlyRatedMovies(movies) {
  return movies.filter((movie) => movie.rating >= 8);
}

// 10. Shopping Cart: Each item has name, price, and quantity.
// Return the total cost of all items.
function cartTotal(cart) {
  let total = 0;

  for (let item of cart) {
    total += item["price"] * item["quantity"];
  }

  return total;
}

// HARD
// 11. Character Search: Given an array of character objects, return the
// character whose name matches searchName (case-insensitive). Return null if absent.
function findCharacter(characters, searchName) {
  for (let character of characters) {
    if (character.name.toLowerCase() === searchName.toLowerCase()) {
      return character;
    }
  }
  return null;
}

// 12. Group by Nation: Given character objects with a nation property,
// return an object grouping characters into arrays by nation.
function groupByNation(characters) {
  const result = characters.reduce((acc, character) => {
    if (!Object.hasOwn(acc, character.nation)) {
      acc[character.nation] = [];
    }
    return acc;
  }, {});

  for (let character of characters) {
    result[character.nation].push(character);
  }

  return result;
}

// 13. Async User Lookup: Fetch JSON from url and return the parsed data.
// Throw a useful error if the response is not OK.
const url = "https://dummyjson.com/products/1";

async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Something went wrong: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

// 14. Retry: Run asyncTask up to attempts times. Return the first successful
// result. If all attempts fail, throw the last error.
async function retry(asyncTask, attempts) {
  let lastError;

  for (let i = 0; i < attempts; i++) {
    try {
      return await asyncTask();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

// 15. Library Manager: Build a class that stores books.
// Methods: addBook(book), removeBook(id), findBook(id), getAvailableBooks().
// A book has id, title, author, and checkedOut (boolean).
class LibraryManager {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  removeBook(id) {
    this.books = this.books.filter((book) => book.id !== id);
  }

  findBook(id) {
    return this.books.find((book) => book.id === id);
  }

  getAvailableBooks() {
    return this.books.filter((book) => book.checkedOut === false);
  }
}

// Suggested self-checks (uncomment after completing the challenges):
// console.log("------------ 1 ------------");
// console.log(greeting("Aang")); // Welcome back, Aang!
// console.log("------------ 2 ------------");
// console.log(toFahrenheit(0)); // 32
// console.log("------------ 3 ------------");
// console.log(evenOrOdd(7)); // odd
// console.log("------------ 4 ------------");
// console.log(countVowels("Katara")); // 3
// console.log("------------ 5 ------------");
// console.log(highestNumber([4, 10, 2])); // 10
// console.log("------------ 6 ------------");
// console.log(removeDuplicates([1, 1, 2, 3, 2])); // [1, 2, 3]
// console.log("------------ 7 ------------");
// console.log(wordCount("Hi hi, team!")); // { hi: 2, team: 1 }
// console.log("------------ 8 ------------");
// console.log(averageScore([80, 90, 100])); // 90
// console.log("------------ 9 ------------");
// console.log(
//   highlyRatedMovies([
//     { title: "A", rating: 9 },
//     { title: "B", rating: 7 },
//   ]),
// );
// console.log("------------ 10 -----------");
// console.log(cartTotal([{ name: "Tea", price: 3, quantity: 2 }])); // 6

// console.log("------------ 11 -----------");
// console.log(findCharacter(avatarCharacters, "Mai"));

// console.log("------------ 12 -----------");
// console.log(groupByNation(avatarCharacters));

// console.log("------------ 13 -----------");
// const data = await fetchData(url);
// console.log(data);

export {
  greeting,
  toFahrenheit,
  evenOrOdd,
  countVowels,
  removeDuplicates,
  wordCount,
  averageScore,
  highlyRatedMovies,
  cartTotal,
  findCharacter,
  groupByNation,
  fetchData,
  retry,
  LibraryManager,
};
