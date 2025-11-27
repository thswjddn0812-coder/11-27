type Size = "small" | "medium" | "large";
type Concept = "Potato" | "Sweet-Potato" | "Cream" | "Hot Chicken";
type Pizza = `${Size}-${Concept}- Pizza`;

const domino: Pizza = "large-Cream- Pizza";

const makePizza = (pizza: Pizza) => {
  if (pizza == "small-Cream- Pizza") {
    console.log("크림 스몰 피자!");
  }
};

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type EndPoint = "Posts" | "Comments" | "Users";

type API = `api/${EndPoint}`;
const test: API = "api/Comments";

type Students = `javascript-${string}`;
const name10: Students = "javascript-여진이";

type Color = `#${string}`;
const red: Color = "#33333";
