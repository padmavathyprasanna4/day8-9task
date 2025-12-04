// Task.jsx
import React, { Fragment } from "react";
import "./Task.css";

function Task() {
  const fruitListWithKeys = ["Apple", "Banana", "Orange", "Grapes"];
  const fruitListWithoutKeys = ["Mango", "Pineapple", "Kiwi", "Papaya"];

  const users = ["Aariya", "Diya", "Charlie", "Diana"];

  const usersWithIds = [
    { id: "u1", name: "Aariya" },
    { id: "u2", name: "Diya" },
    { id: "u3", name: "Charlie" },
  ];

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const nestedCategories = [
    {
      id: "frontend",
      title: "Frontend",
      items: ["React", "Vue", "Angular"],
    },
    {
      id: "backend",
      title: "Backend",
      items: ["Node.js", "Django", "Laravel"],
    },
  ];

  return (
    <div className="task-container">
      {/* 1. Introduction to React Fragment */}
      <section className="task-card">
        <h2>1. Introduction to React.Fragment</h2>
        <p>
          <code>React.Fragment</code> lets you group multiple elements without
          adding extra nodes to the DOM. It is useful when a component must
          return multiple sibling elements, but you don&apos;t want to wrap
          them in an unnecessary <code>&lt;div&gt;</code> or other HTML tag.
          This keeps the DOM clean and avoids layout or styling issues caused by
          unwanted wrapper elements.
        </p>
      </section>

      {/* 2. Basic Fragment Example */}
      <section className="task-card">
        <h2>2. Basic Fragment Example</h2>
        <Fragment>
          <p>This is the first paragraph rendered inside React.Fragment.</p>
          <p>This is the second paragraph rendered inside React.Fragment.</p>
        </Fragment>
      </section>

      {/* 3. Shorthand Fragment Syntax */}
      <section className="task-card">
        <h2>3. Shorthand Fragment Syntax (&lt;&gt; &lt;/&gt;)</h2>
        <>
          <p>First element using shorthand fragment syntax.</p>
          <p>Second element using shorthand fragment syntax.</p>
        </>
      </section>

      {/* 4. Fragment with List */}
      <section className="task-card">
        <h2>4. Fragment with List</h2>
        <p>
          Below is a list rendered using <code>React.Fragment</code> in the map
          callback, without adding extra wrapper elements around each list item.
        </p>
        <ul>
          {fruitListWithKeys.map((fruit) => (
            <Fragment key={fruit}>
              <li>{fruit}</li>
            </Fragment>
          ))}
        </ul>
      </section>

      {/* 5. Styling without Extra Divs */}
      <section className="task-card">
        <h2>5. Styling without Extra Divs</h2>
        <p>
          Fragments let us apply CSS to siblings without wrapping them in
          another element:
        </p>
        <>
          <div className="styled-box box-left">Left Box (styled)</div>
          <div className="styled-box box-right">Right Box (styled)</div>
        </>
      </section>

      {/* 6. Keys in List Rendering */}
      <section className="task-card">
        <h2>6. Keys in List Rendering</h2>
        <p>
          Keys help React identify which items have changed, been added, or
          removed. They should be stable, predictable, and unique for each
          element in a list. Good keys improve performance and prevent bugs
          during re-rendering, especially when list items are reordered or
          updated.
        </p>
      </section>

      {/* 7. Basic List with Keys */}
      <section className="task-card">
        <h2>7. Basic List with Keys</h2>
        <ul>
          {fruitListWithKeys.map((fruit) => (
            <li key={fruit}>{fruit}</li>
          ))}
        </ul>
      </section>

      {/* 8. List without Keys */}
      <section className="task-card">
        <h2>8. List without Keys</h2>
        <p>
          This list intentionally omits <code>key</code> props to demonstrate
          React&apos;s console warning.
        </p>
        <ul>
          {fruitListWithoutKeys.map((fruit) => (
            // Intentionally no key here to trigger warning in console
            <li>{fruit}</li>
          ))}
        </ul>
        <p className="note">
          Open the browser console to see a warning about &quot;Each child in a
          list should have a unique &quot;key&quot; prop.&quot;
        </p>
      </section>

      {/* 9. Dynamic List with Keys (index as key) */}
      <section className="task-card">
        <h2>9. Dynamic List with Keys (Index as Key)</h2>
        <p>
          Using the array index as a key is a last resort. It can cause issues
          when items are reordered, but is acceptable for static lists that
          never change.
        </p>
        <ul>
          {users.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      </section>

      {/* 10. Unique IDs as Keys */}
      <section className="task-card">
        <h2>10. Unique IDs as Keys</h2>
        <p>
          Here we use a unique <code>id</code> property from each object as the
          key, which is the recommended approach.
        </p>
        <ul>
          {usersWithIds.map((user) => (
            <li key={user.id}>
              {user.id} - {user.name}
            </li>
          ))}
        </ul>
      </section>

      {/* 11. Fragment with Table Rows */}
      <section className="task-card">
        <h2>11. Fragment with Table Rows</h2>
        <p>
          Rendering multiple table rows from an array using{" "}
          <code>React.Fragment</code> so that no extra wrapper is added inside{" "}
          <code>&lt;tbody&gt;</code>.
        </p>
        <table className="simple-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Item</th>
            </tr>
          </thead>
          <tbody>
            {nestedCategories.map((category) => (
              <Fragment key={category.id}>
                {category.items.map((item, index) => (
                  <tr key={`${category.id}-${index}`}>
                    <td>{category.title}</td>
                    <td>{item}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </section>

      {/* 12. Map List with Conditional Rendering */}
      <section className="task-card">
        <h2>12. Map List with Conditional Rendering (Even Numbers Only)</h2>
        <p>Only even numbers are rendered, each with a key:</p>
        <ul>
          {numbers
            .filter((num) => num % 2 === 0)
            .map((num) => (
              <li key={num}>Even Number: {num}</li>
            ))}
        </ul>
      </section>

      {/* 13. Nested List with Keys */}
      <section className="task-card">
        <h2>13. Nested List with Keys</h2>
        <p>Each outer and inner list item has its own unique key:</p>
        <ul>
          {nestedCategories.map((category) => (
            <li key={category.id}>
              <strong>{category.title}</strong>
              <ul>
                {category.items.map((item, index) => (
                  <li key={`${category.id}-${index}`}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Task;
