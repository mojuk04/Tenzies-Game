import React from "react";

function signUp(formData) {
  let data = Object.fromEntries(formData);
  console.log(data);
}

const Form = () => {
  return (
    <section
      style={{
        border: "1px solid ",
        maxWidth: "50%",
        margin: "auto",
        padding: "2rem",
        backgroundColor: "#b4b4b4ff",
      }}
    >
      <h2>Sign up form</h2>
      <form action={signUp} style={{ margin: "auto" }}>
        <label htmlFor="email">Email</label>
        <br />
        <input
          style={{
            width: "100%",
            height: "1.75rem",
            borderRadius: "0.9rem",
            padding: "0.3rem",
            border: "none",
          }}
          defaultValue="israel@gmail.com"
          id="email"
          type="email"
          name="email"
          placeholder="johndoe@gmail.com"
        />
        <br /> <br />
        <label htmlFor="password">Password</label>
        <br />
        <input
          style={{
            width: "100%",
            height: "1.75rem",
            borderRadius: "0.9rem",
            padding: "0.3rem",
            border: "none",
          }}
          defaultValue="1234"
          id="password"
          type="password"
          name="password"
          placeholder="*****"
        />
        <br />
        <br />
        <label htmlFor="description">Description</label>
        <textarea
          defaultValue="This is the description"
          name="description"
          id="description"
        ></textarea>
        <br />
        <br />
        <fieldset style={{ display: "flex", flexDirection: "column" }}>
          <legend>Employment Status</legend>
          <label>
            <input
              type="radio"
              name="employment status"
              value="Unemployed"
              defaultChecked={true}
            />
            Unemployed
          </label>
          <label>
            <input type="radio" name="employment status" value="Part-Time" />
            Part Time
          </label>
          <label>
            <input type="radio" name="employment status" value="Full-Time" />
            Full Time
          </label>
        </fieldset>
        <br />
        <label htmlFor="">What is your favorite color?</label>
        <select name="favColor" id="favColor">
          <option value="" disabled>
            --Choose a Color --
          </option>
          <option value="Red">Red</option>
          <option value="Green">Green</option>
          <option value="Yellow">Yellow</option>
          <option value="Blue">Blue</option>
        </select>
        <br />
        <button
          style={{
            width: "100%",
            height: "1.75rem",
            borderRadius: "1rem",
            border: "none",
          }}
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default Form;
