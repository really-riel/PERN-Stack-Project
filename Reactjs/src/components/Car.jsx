import React from "react";

const Car = ({ brand, model, price, year }) => {
  return (
    <li>
      <p>Brand: {brand}</p>
      <p>Model: {model}</p>
      <p>Price: {price}</p>
      <p>Year: {year}</p>
    </li>
  );
};

export default Car;
