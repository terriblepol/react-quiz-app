const h = React.createElement;
const questions = [
  { text: "React is a library for…", options: ["databases", "interfaces", "servers"], answer: 1 },
  { text: "Which hook stores component state?", options: ["useState", "usePage", "useClass"], answer: 0 },
  { text: "React components start with…", options: ["a number", "a capital letter", "an underscore"], answer: 1 }
];

function Quiz() {
  const [index, setIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  if (index >= questions.length) return h("h1", null, `Score: ${score}/${questions.length}`);
  const question = questions[index];
  function answer(option) {
    if (option === question.answer) setScore(score + 1);
    setIndex(index + 1);
  }
  return h("main", null, h("h1", null, question.text),
    ...question.options.map((option, optionIndex) => h("button", { key: option, onClick: () => answer(optionIndex) }, option))
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(Quiz));

