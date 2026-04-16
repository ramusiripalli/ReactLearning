const parent = React.createElement(
  "div",
  {id:"parent"}, React.createElement(
    "div",
    {id:"child"},
   [ 
    React.createElement(
      "h1",
      {id:"header"},
      "I'm an h1 tag")
  ,React.createElement(
      "h1",
      {id:"header"},
      "I'm a sibling  tag") 
    ]
  )
);


{/* <div id="root">
  <div id="parent">
    <div id="child">
      <h1 id="header">I'm an h1 tag</h1>
      <h1 id="header">I'm a sibling  tag</h1>
    </div>
  </div>
</div> */}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);


