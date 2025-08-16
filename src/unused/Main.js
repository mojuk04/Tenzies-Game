import React from "react";
export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);

  let addIngredient = (formData) => {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevArray) => [...prevArray, newIngredient]);
  };
  let newIngredients = ingredients.map((ingredient) => {
    return <li>{ingredient}</li>;
  });

  return (
    <main>
      <form className="add-ingredient-form" action={addIngredient}>
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      <ul>{newIngredients}</ul>
    </main>
  );
}
