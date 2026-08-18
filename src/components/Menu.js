import React, { useState } from "react";

const menuItems = [
  {
    id: 1,
    title: "Buttermilk Pancakes",
    category: "breakfast",
    price: 15.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-1.jpeg",
  },
  {
    id: 2,
    title: "Diner Double",
    category: "lunch",
    price: 13.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-2.jpeg",
  },
  {
    id: 3,
    title: "Godzilla Milkshake",
    category: "shakes",
    price: 6.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-3.jpeg",
  },
  {
    id: 4,
    title: "Country Delight",
    category: "breakfast",
    price: 20.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-4.jpeg",
  },
  {
    id: 5,
    title: "Egg Attack",
    category: "lunch",
    price: 22.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-5.jpeg",
  },
  {
    id: 6,
    title: "Oreo Dream",
    category: "shakes",
    price: 18.99,
    img: "https://vanilla-js-basic-project-8-menu.netlify.app/img/item-6.jpeg",
  },
];

function Menu() {
  const [items] = useState(menuItems);
  const [category, setCategory] = useState("all");

  const filteredItems =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div>
      <h1>Our Menu</h1>

      <div className="buttons">
        <button
          id="filter-btn-1"
          onClick={() => setCategory("breakfast")}
        >
          Breakfast
        </button>

        <button
          id="filter-btn-2"
          onClick={() => setCategory("lunch")}
        >
          Lunch
        </button>

        <button
          id="filter-btn-3"
          onClick={() => setCategory("shakes")}
        >
          Shakes
        </button>
      </div>

      <div className="menu-list">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            data-test-id={`menu-item-${item.category}`}
          >
            <img
              src={item.img}
              alt={item.title}
            />

            <h2>{item.title}</h2>

            <p>{item.category}</p>

            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;