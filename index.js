const parent = React.createElement(
    "div",
    { className: "parent" },
    [React.createElement("div", { id: "mian", className: "child" },

        [React.createElement("h1", { className: "heading" }, "This is my nex text"),
        React.createElement("h2", { className: "heading" }, "This is my nex text"),

        ]),

    React.createElement("div", { className: "child2" },
        [React.createElement("h3", { className: "heading" }, "This is my nex text"),
        React.createElement("p", { className: "heading" }, "This is my nex text"),

        ]),]

);






console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

