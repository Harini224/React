//import React from "react";
//import {createRoot} from "react-dom/client";


// const container = React.createElement("div", { className: "container" }, [
//   React.createElement("h1", {}, "Hello, I am in first row"),
//   React.createElement("div", { className: "row" },[
//     React.createElement("h1", {}, "Hello, me!"),
//     React.createElement("div", {}, [
//       React.createElement("h2", {}, "Hello, I am in second row"),
//     ]),
//   ]
//   )
// ]
// );

// const root = createRoot(document.getElementById("root"));
// root.render(container);


// const heading = React.createElement('h1',{},'Hello, me!');
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(heading);


import React from "react";
import { createRoot } from "react-dom/client";
import ReactDOM from "react-dom";
import { useState } from "react";


const Heading = () => {
  const [count, setCount] = useState(0);

  return (
    <>
    <h1>Product: Wireless Headphones</h1>
    <h2>Price: 500</h2>
    <button onClick={() => setCount(count + 1)}>
     +
    </button>
    <button onClick={() => setCount(count - 1)}>
     -
    </button>
     <h1>TotalPrice: {count}</h1>
     
    </>
  );
}
export default Heading;

const root = createRoot(document.getElementById("root"));
root.render(<Heading />);
