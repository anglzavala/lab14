const byId = (id) => document.getElementById(id);

function updateClock() {
  byId("date-time").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date());
}

updateClock();
window.setInterval(updateClock, 1000);
window.setTimeout(() => byId("welcome").classList.add("is-hidden"), 6500);

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  }
});

byId("ipo-run").addEventListener("click", () => {
  const name = byId("ipo-name").value.trim();
  byId("ipo-output").textContent = name ? `Output: Hello, ${name}!` : "Please enter a name first.";
});
byId("ipo-calc-run").addEventListener("click", () => {
  const first = Number(byId("ipo-calc-a").value);
  const second = Number(byId("ipo-calc-b").value);
  byId("ipo-calc-output").textContent = `Process: ${first} + ${second} = ${first + second}. Output: ${first + second}`;
});
byId("ipo-grade-run").addEventListener("click", () => {
  const scoreField = byId("ipo-score");
  const score = Number(scoreField.value);
  if (scoreField.value === "" || !Number.isFinite(score) || score < 0 || score > 100) {
    byId("ipo-grade-output").textContent = "Enter a score from 0 to 100.";
    return;
  }
  const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
  byId("ipo-grade-output").textContent = `Process: ${score} matches the ${grade} range. Output: Grade ${grade}.`;
});
byId("shop-run").addEventListener("click", () => {
  const price = Number(byId("shop-price").value);
  const tax = Number(byId("shop-tax").value);
  if (byId("shop-price").value === "" || byId("shop-tax").value === "" || price < 0 || tax < 0) {
    byId("shop-output").textContent = "Enter a non-negative price and tax rate.";
    return;
  }
  byId("shop-output").textContent = `Shopping total including tax: $${(price + price * tax / 100).toFixed(2)}`;
});

const editorExamples = {
  intro: {
    html: `<main class="profile"><p class="eyebrow">A little about me</p><h1>Hi, I'm Alex.</h1><p>I am learning to build useful, welcoming websites.</p><a href="https://developer.mozilla.org/">Explore MDN</a><button id="hello">Say hello</button><p id="message"></p></main>`,
    css: `body{font-family:system-ui,sans-serif;padding:2rem;background:#f3f7fb;color:#172b4d}.profile{max-width:34rem;margin:auto;padding:2rem;background:white;border-radius:1rem;box-shadow:0 12px 32px #172b4d20}h1{color:#176b70}button{margin-left:1rem;padding:.65rem 1rem;border:0;border-radius:.5rem;background:#176b70;color:white;cursor:pointer}`,
    js: `document.querySelector("#hello").addEventListener("click",()=>{document.querySelector("#message").textContent="Thanks for visiting!";});`,
  },
  responsive: {
    html: `<main><h1>One layout, every screen</h1><section class="cards"><article><h2>HTML</h2><p>Structure content.</p></article><article><h2>CSS</h2><p>Style the layout.</p></article><article><h2>JavaScript</h2><p>Add interaction.</p></article></section></main>`,
    css: `*{box-sizing:border-box}body{font-family:system-ui,sans-serif;margin:0;padding:2rem;background:#f3f7fb;color:#172b4d}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}.cards article{padding:1.5rem;background:white;border:1px solid #d5deeb;border-radius:1rem}@media(max-width:640px){body{padding:1rem}.cards{grid-template-columns:1fr}}`,
    js: `document.querySelector("h1").textContent="Resize the preview to see the layout adapt.";`,
  },
  calculator: {
    html: `<main><h1>Quick addition</h1><label for="first">First number</label><input id="first" type="number" value="5"><label for="second">Second number</label><input id="second" type="number" value="3"><button id="add">Add</button><p id="result" aria-live="polite"></p></main>`,
    css: `body{font-family:system-ui,sans-serif;padding:2rem;color:#172b4d}label,input,button{display:block;margin:.6rem 0}input,button{padding:.65rem;border:1px solid #aebbd0;border-radius:.5rem}button{background:#176b70;color:white;cursor:pointer}`,
    js: `document.querySelector("#add").addEventListener("click",()=>{const a=Number(document.querySelector("#first").value);const b=Number(document.querySelector("#second").value);document.querySelector("#result").textContent="Sum: "+(a+b);});`,
  },
};
const htmlCode = byId("html-code");
const cssCode = byId("css-code");
const jsCode = byId("js-code");
const preview = byId("preview");
function runCode() {
  preview.srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${cssCode.value}</style></head><body>${htmlCode.value}<script>${jsCode.value}<\/script></body></html>`;
}
function loadEditorExample() {
  const example = editorExamples[byId("editor-example").value];
  htmlCode.value = example.html;
  cssCode.value = example.css;
  jsCode.value = example.js;
  runCode();
}
byId("run-code").addEventListener("click", runCode);
byId("reset-code").addEventListener("click", loadEditorExample);
byId("editor-example").addEventListener("change", loadEditorExample);
loadEditorExample();

const exercises = [
  {
    title: "1. Personal Introduction",
    problem: "Create a page introducing yourself with a heading, paragraph, image, and link.",
    input: "Name: Maya",
    output: "A personal introduction, an image with alt text, and a working resource link.",
    html: `<main><h1>Hi, I'm Maya</h1><p>I love learning to build websites.</p><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 120'%3E%3Crect width='240' height='120' rx='12' fill='%23e8f0f2'/%3E%3Ctext x='120' y='66' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%23123047'%3ELearning%3C/text%3E%3C/svg%3E" alt="Illustration that says Learning"><p><a href="https://developer.mozilla.org/">My favorite resource</a></p></main><style>body{font-family:system-ui,sans-serif;padding:2rem}img{display:block;max-width:100%;margin:1rem 0;border-radius:12px}</style>`,
  },
  {
    title: "2. CSS Design",
    problem: "Style a card using color, font, background, border, margin, padding, and shadow.",
    input: "Card title: Learning",
    output: "A clearly styled card with comfortable spacing and contrast.",
    html: `<style>body{font-family:system-ui,sans-serif;background:#f3f7fb}.card{max-width:28rem;margin:2rem auto;padding:2rem;border:2px solid #176b70;border-radius:14px;background:#fff;color:#172b4d;box-shadow:0 12px 28px #172b4d22}.card h2{color:#176b70}</style><article class="card"><h2>Learning</h2><p>CSS makes a page clear, readable, and welcoming.</p></article>`,
  },
  {
    title: "3. Simple Calculator",
    problem: "Calculate the sum, difference, product, and quotient of two numbers.",
    input: "8 and 2",
    output: "Sum 10 · Difference 6 · Product 16 · Quotient 4",
    html: `<main><h2>Calculator</h2><label>First number <input id="n1" type="number" value="8"></label><label>Second number <input id="n2" type="number" value="2"></label><button id="calc">Calculate</button><p id="answer" aria-live="polite"></p></main><script>document.querySelector("#calc").addEventListener("click",()=>{const a=Number(document.querySelector("#n1").value),b=Number(document.querySelector("#n2").value);document.querySelector("#answer").textContent="Sum "+(a+b)+" | Difference "+(a-b)+" | Product "+(a*b)+" | Quotient "+(b===0?"Undefined":a/b)});<\/script>`,
  },
  {
    title: "4. Student Grade",
    problem: "Enter a score from 0 to 100 and show its letter grade.",
    input: "Score: 82",
    output: "Grade: B (A 90–100, B 80–89, C 70–79, D 60–69, F below 60)",
    html: `<main><h2>Grade Calculator</h2><label>Score (0–100) <input id="score" type="number" min="0" max="100" value="82"></label><button id="grade">Get grade</button><p id="result" aria-live="polite"></p></main><script>document.querySelector("#grade").addEventListener("click",()=>{const field=document.querySelector("#score"),s=Number(field.value);if(field.value===""||s<0||s>100){document.querySelector("#result").textContent="Enter a score from 0 to 100.";return}const g=s>=90?"A":s>=80?"B":s>=70?"C":s>=60?"D":"F";document.querySelector("#result").textContent="Grade: "+g});<\/script>`,
  },
  {
    title: "5. To-Do List",
    problem: "Add tasks, mark them complete, and delete them.",
    input: "Finish homework",
    output: "The task appears; Done marks it complete; Delete removes it.",
    html: `<main><h2>To-Do List</h2><label>New task <input id="task" value="Finish homework"></label><button id="add">Add task</button><ul id="list"></ul></main><script>const field=document.querySelector("#task"),list=document.querySelector("#list");document.querySelector("#add").addEventListener("click",()=>{const text=field.value.trim();if(!text)return;const item=document.createElement("li"),label=document.createElement("span"),done=document.createElement("button"),remove=document.createElement("button");label.textContent=text;done.textContent="Done";remove.textContent="Delete";done.addEventListener("click",()=>{label.classList.toggle("completed");done.textContent=label.classList.contains("completed")?"Undo":"Done"});remove.addEventListener("click",()=>item.remove());item.append(label," ",done," ",remove);list.append(item);field.value=""});<\/script><style>body{font-family:system-ui,sans-serif;padding:1rem}li{margin:.75rem 0}.completed{text-decoration:line-through;color:#526174}button{margin:.2rem;padding:.4rem .7rem;cursor:pointer}</style>`,
  },
];
let currentExercise = 0;
const exerciseCode = byId("exercise-code");
const exercisePreview = byId("exercise-preview");
function runExercise() {
  exercisePreview.srcdoc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${exerciseCode.value}</body></html>`;
}
function loadExercise(index) {
  currentExercise = index;
  const exercise = exercises[index];
  document.querySelectorAll(".exercise-button").forEach((button, i) => {
    button.classList.toggle("active", i === index);
    button.setAttribute("aria-pressed", String(i === index));
  });
  byId("exercise-title").textContent = exercise.title;
  byId("exercise-problem").textContent = exercise.problem;
  byId("exercise-input").textContent = exercise.input;
  byId("exercise-output").textContent = exercise.output;
  exerciseCode.value = exercise.html;
  runExercise();
}
exercises.forEach((exercise, index) => {
  const button = document.createElement("button");
  button.className = "exercise-button";
  button.type = "button";
  button.textContent = exercise.title;
  button.addEventListener("click", () => loadExercise(index));
  byId("exercise-list").append(button);
});
byId("exercise-run").addEventListener("click", runExercise);
byId("exercise-reset").addEventListener("click", () => loadExercise(currentExercise));
loadExercise(0);

byId("even-run").addEventListener("click", () => {
  const field = byId("even-number");
  const number = Number(field.value);
  if (field.value === "" || !Number.isFinite(number)) {
    byId("even-output").textContent = "Enter a valid number to follow the flowchart.";
    return;
  }
  const result = number % 2 === 0 ? "Even" : "Odd";
  byId("even-output").textContent = `Start → Input ${number} → Check ${number} % 2 === 0 → ${result} → End`;
});

const quizQuestions = [
  ["Which stage identifies the need for a program?", "Coding", "Problem identification", "Testing", "Maintenance", 1, "Problem identification defines what needs to be solved."],
  ["Which HTML element identifies main content?", "header", "nav", "main", "footer", 2, "The main element contains the central content of a page."],
  ["An HTML attribute is used to…", "Style only", "Provide extra element information", "Create variables", "Run CSS", 1, "Attributes provide additional information, such as an image's src or alt text."],
  ["Which CSS selector targets every paragraph?", "#p", ".p", "p", "*p", 2, "A type selector uses the element name, p."],
  ["The CSS Box Model includes…", "Content, padding, border, margin", "Header, main, footer", "Let, const, var", "Rows and columns", 0, "The box model consists of content surrounded by padding, border, and margin."],
  ["Which CSS feature adapts styles to viewport size?", "Media query", "Prompt", "Array", "Loop", 0, "Media queries apply rules when viewport conditions match."],
  ["Which keyword creates a changeable block-scoped variable?", "var", "let", "const", "static", 1, "let declares a mutable variable limited to its block."],
  ["What data type is the value 'Hello'?", "Number", "Boolean", "String", "Array", 2, "Text enclosed in quotes is a string."],
  ["Which logical operator means AND?", "||", "&&", "!", "===", 1, "&& is true only when both conditions are true."],
  ["Which statement runs a block when a condition is true?", "if", "for", "function", "array", 0, "An if statement executes its block when its condition is true."],
  ["Which loop is often used to repeat a known number of times?", "for", "prompt", "alert", "querySelector", 0, "A for loop groups initialization, condition, and update."],
  ["Which method selects the first matching DOM element?", "querySelector", "getClass", "prompt", "console.log", 0, "querySelector returns the first element matching a CSS selector."],
  ["Which syntax registers a click handler?", "addEventListener('click', fn)", "click()", "listen(click)", "new Event()", 0, "addEventListener registers a function to run when the event occurs."],
  ["Which operator checks strict equality?", "=", "!=", "===", "||", 2, "=== compares both value and type without coercion."],
];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
function renderQuestion() {
  const app = byId("quiz-app");
  const question = quizQuestions[quizIndex];
  quizAnswered = false;
  app.innerHTML = `<p><b>Question ${quizIndex + 1} of ${quizQuestions.length}</b></p><h3>${question[0]}</h3>${[1, 2, 3, 4].map((choice, index) => `<button class="quiz-choice" data-answer="${index}" type="button">${question[choice]}</button>`).join("")}<div id="quiz-feedback"></div>`;
  app.querySelectorAll(".quiz-choice").forEach((button) => {
    button.addEventListener("click", () => answerQuiz(Number(button.dataset.answer), button));
  });
}
function answerQuiz(answer, selectedButton) {
  if (quizAnswered) return;
  quizAnswered = true;
  const question = quizQuestions[quizIndex];
  const correctAnswer = question[5];
  byId("quiz-app").querySelectorAll(".quiz-choice").forEach((button, index) => {
    button.disabled = true;
    if (index === correctAnswer) button.classList.add("correct");
  });
  if (answer === correctAnswer) quizScore++;
  else selectedButton.classList.add("wrong");
  const feedback = document.createElement("div");
  feedback.className = "quiz-feedback";
  const message = document.createElement("p");
  message.textContent = `${answer === correctAnswer ? "Correct!" : "Not quite."} ${question[6]}`;
  const next = document.createElement("button");
  next.className = "button";
  next.type = "button";
  next.textContent = quizIndex === quizQuestions.length - 1 ? "See score" : "Next question";
  next.addEventListener("click", nextQuestion);
  feedback.append(message, next);
  byId("quiz-feedback").replaceChildren(feedback);
}
function nextQuestion() {
  if (quizIndex < quizQuestions.length - 1) {
    quizIndex++;
    renderQuestion();
    return;
  }
  const app = byId("quiz-app");
  const heading = document.createElement("h3");
  heading.textContent = "Quiz complete";
  const result = document.createElement("p");
  result.textContent = `Your score: ${quizScore} / ${quizQuestions.length}`;
  const restart = document.createElement("button");
  restart.id = "restart-quiz";
  restart.className = "button";
  restart.type = "button";
  restart.textContent = "Restart quiz";
  restart.addEventListener("click", () => {
    quizIndex = 0;
    quizScore = 0;
    renderQuestion();
  });
  app.replaceChildren(heading, result, restart);
}
renderQuestion();

const chatbotTopics = [
  {
    matches: /\b(html|element|attribute|semantic|heading|paragraph|link|image)\b/i,
    title: "HTML structure",
    explanation: "HTML uses nested elements to give content meaning and structure. An opening tag, content, and closing tag form most elements; attributes add details such as an image's source or alternative text. Prefer semantic elements when they describe the content's role.",
    example: '<main><h1>My page</h1><p>Welcome.</p><img src="photo.jpg" alt="A sunny garden"></main>',
    next: "Try adding a section and a link, then check that the image has useful alt text.",
  },
  {
    matches: /\b(css|selector|style|box model|flexbox|grid|responsive|media quer(?:y|ies))\b/i,
    title: "CSS styling and layout",
    explanation: "A CSS rule has a selector and declarations. The box model is content → padding → border → margin; use border-box sizing to make widths easier to reason about. Flexbox is convenient for one-dimensional alignment, Grid for rows and columns, and media queries for changing layout at a breakpoint.",
    example: '.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }\n@media (max-width: 640px) { .cards { grid-template-columns: 1fr; } }',
    next: "Start with a flexible layout, then narrow the browser and add a breakpoint only when the content needs it.",
  },
  {
    matches: /\b(let|const|var|variable|data type|string|boolean|number|array|object)\b/i,
    title: "JavaScript values and variables",
    explanation: "Variables give values names. Use const when you will not reassign the binding and let when you will; var is older function-scoped syntax. JavaScript values include strings, numbers, booleans, arrays, objects, null, and undefined. A const object can still have its properties changed.",
    example: 'const learner = { name: "Sam", lessons: 3 };\nlet nextLesson = learner.lessons + 1;\nconsole.log(learner.name, nextLesson);',
    next: "Check values with typeof, and remember that an input's .value is text until you convert it with Number().",
  },
  {
    matches: /\b(arithmetic|operator|logical|comparison|compare|addition|subtract|multiply|divide)\b/i,
    title: "Operators",
    explanation: "Arithmetic operators calculate numbers, comparison operators produce booleans, and logical operators combine boolean conditions. Prefer === for strict equality; && requires both conditions and || requires at least one.",
    example: 'const total = Number(price) * quantity;\nconst eligible = total >= 20 && inStock;',
    next: "If a condition behaves unexpectedly, inspect each side separately with console.log().",
  },
  {
    matches: /\b(if|else|condition|conditional|grade|decision)\b/i,
    title: "Conditional logic",
    explanation: "An if/else statement selects a path based on a boolean condition. Put the most restrictive or highest boundary first when ranges overlap, so a score of 95 is not caught by a lower threshold.",
    example: 'if (score >= 90) grade = "A";\nelse if (score >= 80) grade = "B";\nelse grade = "Keep practicing";',
    next: "Test boundary values such as 59, 60, 79, 80, 89, and 90.",
  },
  {
    matches: /\b(loop|for loop|while)\b/i,
    title: "Loops",
    explanation: "A loop repeats a block. A for loop is a good fit when you can describe initialization, a stopping condition, and an update. A while loop is useful when repetition depends on a condition; update the state so it can eventually stop.",
    example: 'for (let i = 0; i < 3; i++) {\n  console.log("Step", i + 1);\n}',
    next: "Trace the counter's initial value, condition, and update to spot off-by-one or infinite-loop bugs.",
  },
  {
    matches: /\b(function|parameter|return|reusable)\b/i,
    title: "Functions",
    explanation: "A function names a reusable set of steps. Parameters receive inputs; return sends a result back to the caller. Returning a value is different from displaying it.",
    example: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet("Sam"));',
    next: "Try calling the function with an empty string or another name to see how its input changes the result.",
  },
  {
    matches: /\b(dom|event|click|button|listener|queryselector|textcontent)\b/i,
    title: "DOM and event handling",
    explanation: "The DOM is the browser's object representation of the document. Select an element, attach an event listener, and update textContent to respond to a user action. Check that the selector matches an element before using it.",
    example: 'const button = document.querySelector("#save");\nbutton.addEventListener("click", () => {\n  document.querySelector("#status").textContent = "Saved";\n});',
    next: "If a button does nothing, check the browser console, element IDs, and whether the script runs after the markup exists.",
  },
  {
    matches: /\b(error|debug|bug|does nothing|not working|fix|undefined|syntax)\b/i,
    title: "Debugging a common issue",
    explanation: "Debug in small steps: read the first console error, confirm selectors find an element, check spelling and matching brackets/quotes, and inspect input values. Add a temporary console.log before the failing line, then test one fix at a time.",
    example: 'const button = document.querySelector("#save");\nconsole.log("Button found:", Boolean(button));\nif (button) button.addEventListener("click", handleSave);',
    next: "For 'Cannot read properties of null', the selector did not find an element or the script ran too early.",
  },
  {
    matches: /\b(project|steps|to.?do|todo|build|plan)\b/i,
    title: "A step-by-step project plan",
    explanation: "For a to-do list, first define the behavior: add a non-empty task, mark it complete, and delete it. Build the semantic form and list in HTML, style focus and completed states in CSS, then in JavaScript create list elements, attach button handlers, and test blank input, repeated tasks, and deletion.",
    example: 'const item = document.createElement("li");\nconst label = document.createElement("span");\nlabel.textContent = taskInput.value.trim();\nitem.append(label);\ntaskList.append(item);',
    next: "Add one behavior at a time and verify it before moving to the next feature.",
  },
];

function makeChatMessage(message, type) {
  const wrapper = document.createElement("div");
  wrapper.className = `chat ${type}`;
  const speaker = document.createElement("b");
  speaker.textContent = type === "user" ? "You: " : "Learning assistant: ";
  const body = document.createElement("span");
  body.textContent = message;
  wrapper.append(speaker, body);
  byId("chat-messages").append(wrapper);
  byId("chat-messages").scrollTop = byId("chat-messages").scrollHeight;
}

function createChatReply(question) {
  const topic = chatbotTopics.find((item) => item.matches.test(question));
  if (!topic) {
    return "I can help with HTML elements, CSS and responsive layouts, JavaScript variables, operators, conditions, loops, functions, DOM events, debugging, and project planning. Include the relevant code or error message and what you expected to happen for more focused guidance.";
  }
  return `${topic.title}\n\n${topic.explanation}\n\nExample:\n${topic.example}\n\nNext step: ${topic.next}`;
}

function sendChatQuestion(question) {
  const text = question.trim();
  if (!text) return;
  makeChatMessage(text, "user");
  window.setTimeout(() => makeChatMessage(createChatReply(text), "bot"), 180);
}
byId("chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = byId("chat-input");
  sendChatQuestion(input.value);
  input.value = "";
  input.focus();
});
document.querySelectorAll(".prompt-button").forEach((button) => {
  button.addEventListener("click", () => sendChatQuestion(button.textContent));
});
