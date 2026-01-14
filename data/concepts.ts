import { Concept } from '@/types/concept';

export const concepts: Concept[] = [
  {
    slug: 'jsx',
    title: 'JSX',
    level: 'Beginner',
    category: 'Core',
    definition:
      'JSX is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript. It is used by React to describe what the UI should look like.',
    analogy:
      'JSX is like writing UI in a mix of HTML and JavaScript, similar to how we write thoughts in a mix of words and expressions.',
    example: `
const element = <h1>Hello, JSX!</h1>;

function App() {
  return <div>Welcome to React</div>;
}
`,
    mistakes: [
      'Thinking JSX is HTML (it is JavaScript)',
      'Forgetting to wrap expressions inside curly braces {}',
      'Using class instead of className',
      'Returning multiple elements without a parent wrapper',
    ],
    explain30:
      'JSX lets us write UI code in a clean and readable way, and it gets converted to React.createElement calls behind the scenes.',
    interviewQnA: [
      {
        question: 'What is JSX in React?',
        answer:
          'JSX is a syntax extension for JavaScript that allows developers to write HTML-like structures inside JavaScript. React uses JSX to describe UI components.',
      },
      {
        question: 'Is JSX mandatory to use React?',
        answer:
          'No, JSX is not mandatory. React can be written using React.createElement, but JSX makes the code more readable and maintainable.',
      },
      {
        question: 'How does JSX work internally?',
        answer:
          'JSX is transpiled by tools like Babel into React.createElement calls, which create React elements that the Virtual DOM understands.',
      },
      {
        question: 'Why do we use curly braces {} in JSX?',
        answer:
          'Curly braces allow us to embed JavaScript expressions inside JSX, such as variables, function calls, or conditional expressions.',
      },
      {
        question: 'What are the rules of JSX?',
        answer:
          'JSX must return a single parent element, use camelCase for attributes, className instead of class, and JavaScript expressions inside curly braces.',
      },
    ],
  },
  {
    slug: 'components',
    title: 'Components',
    level: 'Beginner',
    category: 'Core',
    definition:
      'Components are independent, reusable pieces of UI in React that define how a part of the interface should look and behave.',
    analogy:
      'Components are like LEGO blocks — small reusable pieces that can be combined to build complex UIs.',
    example: `
function Button() {
  return <button>Click Me</button>;
}
`,
    mistakes: [
      'Creating very large components instead of splitting them',
      'Not reusing components',
      'Mixing too much logic and UI in one component',
      'Not following proper naming conventions',
    ],
    explain30:
      'Components are reusable UI building blocks that return JSX and help split the UI into manageable pieces.',
    interviewQnA: [
      {
        question: 'What is a component in React?',
        answer:
          'A component is a reusable and independent piece of UI that returns JSX and controls a specific part of the interface.',
      },
      {
        question: 'What are the types of components in React?',
        answer:
          'There are two main types: Functional Components and Class Components. Modern React mainly uses functional components with hooks.',
      },
      {
        question: 'Why should we break UI into components?',
        answer:
          'Breaking UI into components improves reusability, readability, maintainability, and makes testing easier.',
      },
      {
        question: 'Can a component return multiple elements?',
        answer:
          'No, a component must return a single parent element. Multiple elements can be wrapped using a div or React.Fragment.',
      },
      {
        question: 'What is a pure component?',
        answer:
          'A pure component renders the same output for the same props and state, helping optimize performance.',
      },
    ],
  },
  {
    slug: 'props',
    title: 'Props',
    level: 'Beginner',
    category: 'Core',
    definition:
      'Props are read-only inputs passed from a parent component to a child component to configure and customize its behavior.',
    analogy:
      'Props are like function arguments that help pass data into components.',
    example: `
function User({ name }) {
  return <h1>Hello, {name}</h1>;
}

// Usage
<User name="Alex" />
`,
    mistakes: [
      'Mutating props inside a child component',
      'Using props as state',
      'Passing too many props (prop drilling)',
      'Not using default values for optional props',
    ],
    explain30:
      'Props are immutable data passed from parent to child components to control how components render.',
    interviewQnA: [
      {
        question: 'What are props in React?',
        answer:
          'Props are inputs passed from parent to child components that allow data and configuration to flow through the component tree.',
      },
      {
        question: 'Are props mutable?',
        answer:
          'No, props are read-only. A component should never modify its own props.',
      },
      {
        question: 'What is prop drilling?',
        answer:
          'Prop drilling is passing props through multiple levels of components just to reach a deeply nested component.',
      },
      {
        question: 'How can we avoid prop drilling?',
        answer:
          'Prop drilling can be avoided using Context API, state management libraries, or component composition.',
      },
      {
        question: 'What is the difference between props and state?',
        answer:
          'Props are passed from parent and are read-only, while state is managed within a component and can change over time.',
      },
    ],
  },
  {
    slug: 'state',
    title: 'State',
    level: 'Beginner',
    category: 'Core',
    definition:
      'State is a built-in object in React used to store dynamic data that determines how a component renders and behaves.',
    analogy:
      'State is like a component’s personal memory that can change over time.',
    example: `
const [count, setCount] = useState(0);
`,
    mistakes: [
      'Directly mutating state',
      'Creating unnecessary state',
      'Updating state without considering previous value',
    ],
    explain30:
      'State holds dynamic values that change over time and trigger re-renders when updated.',
    interviewQnA: [
      {
        question: 'What is state in React?',
        answer:
          'State is an object that stores dynamic data for a component and controls how the component behaves and renders.',
      },
      {
        question: 'Why does updating state re-render a component?',
        answer:
          'React re-renders a component when state changes so that the UI stays in sync with the latest data.',
      },
      {
        question: 'Can we modify state directly?',
        answer:
          'No. State should always be updated using the setter function to ensure React knows about the change.',
      },
      {
        question: 'When should you avoid using state?',
        answer:
          'If a value does not affect rendering or can be derived from props, it should not be stored in state.',
      },
    ],
  },
  {
    slug: 'use-state',
    title: 'useState Hook',
    level: 'Beginner',
    category: 'Hooks',
    definition:
      'useState is a React Hook that allows functional components to manage local state.',
    analogy:
      'useState is like a small memory box that remembers values between renders.',
    example: `
const [count, setCount] = useState(0);
`,
    mistakes: [
      'Mutating state directly',
      'Using state when a normal variable is enough',
      'Not using functional updates when needed',
    ],
    explain30:
      'useState provides a state variable and a function to update it.',
    interviewQnA: [
      {
        question: 'What does useState return?',
        answer:
          'useState returns an array with two values: the current state and a function to update that state.',
      },
      {
        question: 'Why is useState asynchronous?',
        answer:
          'React batches state updates for performance, so updates may not reflect immediately.',
      },
      {
        question: 'What is a functional update in useState?',
        answer:
          'It is when you pass a function to setState to access the previous state safely.',
      },
      {
        question: 'Can multiple useState hooks be used in one component?',
        answer:
          'Yes, multiple useState hooks can be used to manage independent pieces of state.',
      },
    ],
  },
  {
    slug: 'use-effect',
    title: 'useEffect Hook',
    level: 'Beginner',
    category: 'Hooks',
    definition:
      'useEffect is a React Hook used to perform side effects such as data fetching, subscriptions, and DOM updates.',
    analogy:
      'useEffect is like doing background work after the UI has been painted.',
    example: `
useEffect(() => {
  fetchData();
}, []);
`,
    mistakes: [
      'Missing dependency array',
      'Incorrect dependencies causing infinite loops',
      'Putting heavy logic inside useEffect',
    ],
    explain30:
      'useEffect runs side effects after render and can re-run based on dependencies.',
    interviewQnA: [
      {
        question: 'What is a side effect in React?',
        answer:
          'A side effect is any operation that affects something outside the component, like API calls or subscriptions.',
      },
      {
        question: 'What does the dependency array control?',
        answer:
          'It controls when the effect should re-run based on changes to listed variables.',
      },
      {
        question: 'What happens if dependency array is empty?',
        answer:
          'The effect runs only once after the initial render.',
      },
      {
        question: 'How do you clean up effects?',
        answer:
          'By returning a cleanup function inside useEffect.',
      },
    ],
  },
  {
    slug: 'lexical-scope',
    title: 'Lexical Scope',
    level: 'Beginner',
    category: 'JavaScript',
    definition:
      'Lexical scope means that variable access is determined by where the code is written, not where it is executed.',
    analogy:
      'Like family rules that are decided at birth and never change.',
    example: `
function outer() {
  let a = 10;
  function inner() {
    console.log(a);
  }
}
`,
    mistakes: ['Confusing lexical scope with dynamic scope'],
    explain30:
      'JavaScript determines scope based on code structure.',
    interviewQnA: [
      {
        question: 'What is lexical scope?',
        answer:
          'Lexical scope means variables are accessible based on where they are declared in the source code.',
      },
      {
        question: 'Does JavaScript use lexical or dynamic scoping?',
        answer:
          'JavaScript uses lexical scoping.',
      },
      {
        question: 'How is lexical scope related to closures?',
        answer:
          'Closures rely on lexical scope to remember variables from outer functions.',
      },
    ],
  },
  {
    slug: 'hoisting',
    title: 'Hoisting',
    level: 'Beginner',
    category: 'JavaScript',
    definition:
      'Hoisting is JavaScript’s behavior of moving declarations to the top of their scope during compilation.',
    analogy:
      'Like reading chapter headings before reading the content.',
    example: `
console.log(a); // undefined
var a = 10;
`,
    mistakes: [
      'Assuming let and const behave like var',
      'Using variables before declaration',
    ],
    explain30:
      'Only declarations are hoisted, not initializations.',
    interviewQnA: [
      {
        question: 'What gets hoisted in JavaScript?',
        answer:
          'Variable and function declarations are hoisted, but initializations are not.',
      },
      {
        question: 'Are let and const hoisted?',
        answer:
          'Yes, but they are in the Temporal Dead Zone and cannot be accessed before declaration.',
      },
      {
        question: 'Are arrow functions hoisted?',
        answer:
          'No, arrow functions behave like variables and are not hoisted.',
      },
    ],
  },
  {
    slug: 'immutability',
    title: 'Immutability',
    level: 'Beginner',
    category: 'JavaScript',
    definition:
      'Immutability means data should never be changed directly. Instead, new copies of data should be created with the required changes.',
    analogy:
      'Like making a photocopy and editing that, instead of writing on the original document.',
    example: `
setArr([...arr, 4]);
setUser({ ...user, age: 30 });
`,
    mistakes: [
      'Directly mutating arrays or objects',
      'Using push/pop instead of spread or map',
    ],
    explain30:
      'Immutability means creating new data instead of modifying existing data.',
    interviewQnA: [
      {
        question: 'Why is immutability important in React?',
        answer:
          'React relies on immutability to detect changes efficiently and trigger re-renders correctly.',
      },
      {
        question: 'What happens if you mutate state directly?',
        answer:
          'React may not detect the change, causing the UI to not update as expected.',
      },
      {
        question: 'How do you update arrays immutably?',
        answer:
          'By using methods like map, filter, concat, or spread operator instead of push or splice.',
      },
      {
        question: 'Is immutability a JavaScript feature?',
        answer:
          'No, JavaScript allows mutation, but React encourages immutability as a best practice.',
      },
    ],
  },
  {
    slug: 'controlled-components',
    title: 'Controlled Components',
    level: 'Beginner',
    category: 'Patterns',
    definition:
      'Controlled components are form elements whose values are fully controlled by React state.',
    analogy:
      'Like a remote-controlled device where React holds the remote.',
    example: `
const [value, setValue] = useState('');

<input
  value={value}
  onChange={e => setValue(e.target.value)}
/>
`,
    mistakes: [
      'Mixing controlled and uncontrolled inputs',
      'Forgetting onChange handler',
    ],
    explain30:
      'In controlled components, React controls the form input values.',
    interviewQnA: [
      {
        question: 'What is a controlled component?',
        answer:
          'A component where form data is handled by React state.',
      },
      {
        question: 'Why are controlled components preferred?',
        answer:
          'They give full control over form behavior, validation, and submission.',
      },
      {
        question: 'What is an uncontrolled component?',
        answer:
          'A component that relies on the DOM to manage its state using refs.',
      },
      {
        question: 'When should you use uncontrolled components?',
        answer:
          'When you need quick forms or are integrating with non-React libraries.',
      },
    ],
  },
  {
    slug: 'strict-mode',
    title: 'Strict Mode',
    level: 'Intermediate',
    category: 'Architecture',
    definition:
      'StrictMode is a development-only tool that highlights potential problems in a React application.',
    analogy:
      'Like a strict teacher who checks your work twice.',
    example: `
<React.StrictMode>
  <App />
</React.StrictMode>
`,
    mistakes: [
      'Thinking StrictMode affects production',
      'Removing it instead of fixing warnings',
    ],
    explain30:
      'StrictMode runs extra checks in development to catch bugs early.',
    interviewQnA: [
      {
        question: 'Does React StrictMode run in production?',
        answer:
          'No, StrictMode only runs in development and has no impact on production builds.',
      },
      {
        question: 'Why does StrictMode double invoke some functions?',
        answer:
          'To help detect side effects and unsafe lifecycle usage.',
      },
      {
        question: 'What issues does StrictMode detect?',
        answer:
          'Unsafe lifecycles, deprecated APIs, and side effects.',
      },
    ],
  },
  {
    slug: 'dependency-array',
    title: 'Dependency Array',
    level: 'Intermediate',
    category: 'Hooks',
    definition:
      'The dependency array controls when a useEffect hook should re-run.',
    analogy:
      'Like conditions that decide when an alarm should ring.',
    example: `
useEffect(() => {
  fetchData();
}, [count]);
`,
    mistakes: [
      'Missing dependencies',
      'Adding unnecessary dependencies',
      'Ignoring ESLint warnings',
    ],
    explain30:
      'Dependency array decides when an effect should re-run.',
    interviewQnA: [
      {
        question: 'What happens if dependency array is omitted?',
        answer:
          'The effect runs after every render.',
      },
      {
        question: 'What does an empty dependency array mean?',
        answer:
          'The effect runs only once after the initial render.',
      },
      {
        question: 'Why does ESLint warn about missing dependencies?',
        answer:
          'To prevent stale closures and unexpected behavior.',
      },
    ],
  },
  {
    slug: 'use-context',
    title: 'useContext',
    level: 'Intermediate',
    category: 'Hooks',
    definition:
      'useContext allows components to access shared data without passing props manually.',
    analogy:
      'Like a public notice board accessible to everyone.',
    example: `
const user = useContext(AuthContext);
`,
    mistakes: [
      'Overusing context',
      'Storing frequently changing values in context',
    ],
    explain30:
      'useContext provides access to global shared data.',
    interviewQnA: [
      {
        question: 'What problem does useContext solve?',
        answer:
          'It solves prop drilling by providing direct access to shared data.',
      },
      {
        question: 'When should you avoid useContext?',
        answer:
          'When data changes frequently or affects many components unnecessarily.',
      },
      {
        question: 'Does useContext replace Redux?',
        answer:
          'No, useContext is for sharing data, not for complex state management.',
      },
    ],
  },
  {
    slug: 'use-ref',
    title: 'useRef',
    level: 'Intermediate',
    category: 'Hooks',
    definition:
      'useRef creates a mutable object that persists across renders without causing re-renders.',
    analogy:
      'Like a sticky note that stays with the component.',
    example: `
const inputRef = useRef(null);
inputRef.current.focus();
`,
    mistakes: [
      'Using ref instead of state',
      'Mutating DOM unnecessarily',
    ],
    explain30:
      'useRef stores values that do not trigger re-renders.',
    interviewQnA: [
      {
        question: 'When should you use useRef?',
        answer:
          'For accessing DOM elements or storing mutable values that don’t affect UI.',
      },
      {
        question: 'Does updating useRef cause re-render?',
        answer:
          'No, updating ref.current does not trigger a re-render.',
      },
      {
        question: 'useRef vs useState?',
        answer:
          'useState triggers re-render; useRef does not.',
      },
    ],
  },
  {
    slug: 'memoization',
    title: 'Memoization',
    level: 'Intermediate',
    category: 'Performance',
    definition:
      'Memoization is an optimization technique where the result of an expensive computation is stored and reused instead of recalculating it.',
    analogy:
      'Like saving solved math answers so you don’t solve the same problem again.',
    example: `
const result = useMemo(() => expensiveCalculation(data), [data]);
`,
    mistakes: [
      'Using memoization everywhere without measuring performance',
      'Memoizing cheap computations',
    ],
    explain30:
      'Memoization caches results to avoid unnecessary recalculations.',
    interviewQnA: [
      {
        question: 'What is memoization?',
        answer:
          'Memoization stores the result of expensive operations and reuses them when inputs don’t change.',
      },
      {
        question: 'How is memoization used in React?',
        answer:
          'Using useMemo, useCallback, and React.memo.',
      },
      {
        question: 'Is memoization always good?',
        answer:
          'No, it adds memory overhead and should only be used when performance issues exist.',
      },
    ],
  },
  {
    slug: 'container-presentational',
    title: 'Container–Presentational Pattern',
    level: 'Intermediate',
    category: 'Patterns',
    definition:
      'This pattern separates business logic (container) from UI rendering (presentational components).',
    analogy:
      'Like a chef (logic) and a waiter (UI).',
    example: `
Container: handles data fetching
Presentational: renders UI
`,
    mistakes: [
      'Over-engineering small components',
      'Too many layers of abstraction',
    ],
    explain30:
      'Separates logic from UI for cleaner and reusable components.',
    interviewQnA: [
      {
        question: 'Why use container-presentational pattern?',
        answer:
          'It improves readability, testability, and separation of concerns.',
      },
      {
        question: 'Is this pattern still relevant with hooks?',
        answer:
          'Yes, but hooks reduce the need for strict separation.',
      },
      {
        question: 'What replaced this pattern in modern React?',
        answer:
          'Custom hooks and composition.',
      },
    ],
  },
  {
    slug: 'custom-hook-pattern',
    title: 'Custom Hook Pattern',
    level: 'Intermediate',
    category: 'Patterns',
    definition:
      'Custom hooks extract reusable logic from components using built-in React hooks.',
    analogy:
      'Like writing a reusable recipe instead of cooking from scratch every time.',
    example: `
function useFetch(url) {
  const [data, setData] = useState(null);
}
`,
    mistakes: [
      'Breaking the rules of hooks',
      'Using hooks conditionally',
    ],
    explain30:
      'Custom hooks allow reusable stateful logic.',
    interviewQnA: [
      {
        question: 'What is a custom hook?',
        answer:
          'A function that starts with use and contains reusable hook logic.',
      },
      {
        question: 'Why do custom hooks start with "use"?',
        answer:
          'So React can enforce hook rules using linting.',
      },
      {
        question: 'Can custom hooks return JSX?',
        answer:
          'No, they return data or functions, not UI.',
      },
    ],
  },
  {
    slug: 'closures',
    title: 'Closures',
    level: 'Intermediate',
    category: 'JavaScript',
    definition:
      'A closure is created when a function remembers variables from its outer scope even after the outer function finishes execution.',
    analogy:
      'Like a backpack that carries variables wherever the function goes.',
    example: `
function counter() {
  let count = 0;
  return () => ++count;
}
const inc = counter();
inc(); // 1
inc(); // 2
`,
    mistakes: [
      'Unnecessary closures causing memory leaks',
      'Misunderstanding stale closures in hooks',
    ],
    explain30:
      'Closures allow functions to access variables from their lexical scope.',
    interviewQnA: [
      {
        question: 'What is a closure?',
        answer:
          'A function bundled with its lexical environment.',
      },
      {
        question: 'Where are closures used in React?',
        answer:
          'In hooks, callbacks, event handlers, and effects.',
      },
      {
        question: 'What is a stale closure?',
        answer:
          'When a closure captures outdated state or props.',
      },
    ],
  },
  {
    slug: 'event-loop',
    title: 'Event Loop',
    level: 'Intermediate',
    category: 'JavaScript',
    definition:
      'The event loop manages asynchronous operations by coordinating the call stack and task queues.',
    analogy:
      'Like a restaurant waiter managing multiple orders.',
    example: `
setTimeout(() => console.log('Hi'), 0);
`,
    mistakes: [
      'Thinking setTimeout runs immediately',
      'Misunderstanding async execution order',
    ],
    explain30:
      'The event loop enables non-blocking asynchronous behavior.',
    interviewQnA: [
      {
        question: 'What is the event loop?',
        answer:
          'A mechanism that executes queued tasks when the call stack is empty.',
      },
      {
        question: 'Is JavaScript multi-threaded?',
        answer:
          'No, JavaScript is single-threaded but asynchronous.',
      },
      {
        question: 'Where do promises go?',
        answer:
          'Microtask queue.',
      },
    ],
  },
  {
    slug: 'call-stack',
    title: 'Call Stack & Memory Heap',
    level: 'Intermediate',
    category: 'JavaScript',
    definition:
      'The call stack tracks function execution, while the heap stores objects and memory allocations.',
    analogy:
      'Stack of plates (stack) and a warehouse (heap).',
    example:
      'Function calls are pushed and popped from the call stack.',
    mistakes: [
      'Stack overflow due to deep recursion',
    ],
    explain30:
      'Stack executes functions, heap stores objects.',
    interviewQnA: [
      {
        question: 'What causes stack overflow?',
        answer:
          'Too many nested function calls.',
      },
      {
        question: 'Where are objects stored?',
        answer:
          'In the memory heap.',
      },
    ],
  },
  {
    slug: 'currying',
    title: 'Currying',
    level: 'Intermediate',
    category: 'JavaScript',
    definition:
      'Currying transforms a function with multiple arguments into a sequence of functions.',
    analogy:
      'Ordering food step by step instead of all at once.',
    example: `
const add = a => b => a + b;
add(2)(3);
`,
    mistakes: [
      'Overusing currying where not needed',
    ],
    explain30:
      'Currying breaks a function into chained function calls.',
    interviewQnA: [
      {
        question: 'What is currying?',
        answer:
          'Transforming a function into multiple single-argument functions.',
      },
      {
        question: 'Why is currying useful?',
        answer:
          'It helps create reusable and composable functions.',
      },
      {
        question: 'Is currying used in React?',
        answer:
          'Yes, especially in functional programming patterns.',
      },
    ],
  },
  {
    slug: 'debounce',
    title: 'Debounce',
    level: 'Intermediate',
    category: 'JavaScript',
    definition:
      'Debouncing delays the execution of a function until a certain time has passed since the last invocation.',
    analogy:
      'Waiting for someone to stop typing before responding.',
    example: `
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Usage
const handleSearch = debounce(() => {
  console.log("API Call");
}, 500);
`,
    mistakes: [
      'Using debounce when throttle is required',
      'Setting an incorrect delay time',
    ],
    explain30:
      'Debounce executes a function only after the user stops triggering an event.',
    interviewQnA: [
      {
        question: 'What is debouncing?',
        answer:
          'Debouncing ensures a function runs only after a pause in repeated events.',
      },
      {
        question: 'Why is debouncing important?',
        answer:
          'It improves performance by reducing unnecessary function calls.',
      },
      {
        question: 'Debounce vs Throttle?',
        answer:
          'Debounce waits for the event to stop, while throttle runs at fixed intervals.',
      },
      {
        question: 'Where is debounce used in React?',
        answer:
          'Search inputs, API calls, resize and scroll handlers.',
      },
    ],
  },
  {
    slug: 'throttle',
    title: 'Throttle',
    level: 'Intermediate',
    category: 'JavaScript',
    definition: 'Throttle limits how often a function can run over time.',
    analogy: 'Like a speed limiter in a car.',
    example: `
function throttle(fn, limit) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}
// Usage: throttled scroll
window.addEventListener('scroll', throttle(() => console.log('Scroll'), 200));
`,
    mistakes: ['Confusing with debounce', 'Setting limit too low or high'],
    explain30: 'Throttle executes a function at most once per specified interval.',
    interviewQnA: [
      { question: 'What is throttle?', answer: 'Throttle limits a function to run at fixed intervals.' },
      { question: 'Throttle vs Debounce?', answer: 'Throttle runs periodically, debounce runs after inactivity.' },
      { question: 'Where is throttle used in React?', answer: 'Scrolling, resizing, or other frequent events.' },
    ],
  },
  {
    slug: 'reconciliation',
    title: 'Reconciliation',
    level: 'Advanced',
    category: 'Architecture',
    definition: 'Reconciliation is React’s process of comparing old and new Virtual DOM to update the UI efficiently.',
    analogy: 'Like comparing two versions of a document instead of rewriting everything.',
    example: 'React compares previous and current Virtual DOM trees and updates only changed parts.',
    mistakes: ['Assuming full DOM re-render'],
    explain30: 'React updates only what changed in the DOM using reconciliation.',
    interviewQnA: [
      { question: 'What is React reconciliation?', answer: 'It is React comparing old and new Virtual DOM to update efficiently.' },
      { question: 'Why is reconciliation important?', answer: 'It avoids unnecessary DOM updates improving performance.' },
      { question: 'How does React decide what to update?', answer: 'Using the diffing algorithm on Virtual DOM trees.' },
    ],
  },
  {
    slug: 'fiber',
    title: 'Fiber Architecture',
    level: 'Advanced',
    category: 'Architecture',
    definition: 'Fiber is React’s engine enabling incremental rendering and task scheduling.',
    analogy: 'Breaking work into small tasks instead of doing everything at once.',
    example: 'Fiber allows pausing and resuming rendering for responsive UI.',
    mistakes: ['Thinking Fiber is a public API'],
    explain30: 'Fiber improves responsiveness by splitting rendering into units.',
    interviewQnA: [
      { question: 'What is Fiber in React?', answer: 'Fiber is the new rendering architecture for incremental rendering.' },
      { question: 'Why was Fiber introduced?', answer: 'To enable concurrent rendering and improve performance.' },
      { question: 'Can we access Fiber directly?', answer: 'No, it is internal to React.' },
    ],
  },
  {
    slug: 'batching',
    title: 'Batching State Updates',
    level: 'Advanced',
    category: 'Architecture',
    definition: 'Batching groups multiple state updates into a single render to improve performance.',
    analogy: 'Collecting messages before sending one email.',
    example: 'Multiple setState calls in one event trigger a single render.',
    mistakes: ['Expecting immediate state updates'],
    explain30: 'React batches multiple state changes to reduce renders and improve efficiency.',
    interviewQnA: [
      { question: 'What is batching in React?', answer: 'Combining multiple state updates into a single render.' },
      { question: 'Why is batching useful?', answer: 'Reduces re-renders and improves performance.' },
      { question: 'Does batching happen in async events?', answer: 'Yes, React 18 batches even async updates.' },
    ],
  },
  {
    slug: 'concurrent-rendering',
    title: 'Concurrent Rendering',
    level: 'Advanced',
    category: 'Architecture',
    definition: 'Concurrent rendering allows React to pause and resume rendering work.',
    analogy: 'Multitasking in the browser.',
    example: 'useTransition() lets you mark UI updates as non-urgent.',
    mistakes: ['Assuming synchronous rendering'],
    explain30: 'React can interrupt rendering to keep the app responsive.',
    interviewQnA: [
      { question: 'What is concurrent rendering?', answer: 'Rendering that can be paused, interrupted, and resumed by React.' },
      { question: 'Why is concurrent rendering important?', answer: 'It improves responsiveness of the UI.' },
      { question: 'How can we enable concurrent rendering?', answer: 'Using React 18 features like startTransition and Suspense.' },
    ],
  },
  {
    slug: 'use-memo',
    title: 'useMemo',
    level: 'Advanced',
    category: 'Performance',
    definition: 'useMemo memoizes expensive calculations between renders.',
    analogy: 'Remembering previous answers to avoid recalculating.',
    example: 'const result = useMemo(() => heavyCalc(data), [data]);',
    mistakes: ['Premature optimization'],
    explain30: 'Caches calculated values to optimize performance.',
    interviewQnA: [
      { question: 'What is useMemo?', answer: 'A hook to memoize values and avoid expensive recalculations.' },
      { question: 'When should we use useMemo?', answer: 'For expensive calculations that don’t need to run on every render.' },
      { question: 'Does useMemo memoize functions?', answer: 'No, useMemo memoizes values, useCallback memoizes functions.' },
    ],
  },
  {
    slug: 'use-callback',
    title: 'useCallback',
    level: 'Advanced',
    category: 'Performance',
    definition: 'useCallback memoizes function references to prevent unnecessary re-creations.',
    analogy: 'Reusing the same remote instead of getting a new one each time.',
    example: 'const memoFn = useCallback(() => doSomething(), [deps]);',
    mistakes: ['Using unnecessarily', 'Overusing without performance need'],
    explain30: 'Caches function references between renders.',
    interviewQnA: [
      { question: 'What is useCallback?', answer: 'A hook to memoize functions and avoid recreating them on each render.' },
      { question: 'Why is useCallback important?', answer: 'Prevents child components from unnecessary re-renders.' },
      { question: 'useCallback vs useMemo?', answer: 'useCallback memoizes functions, useMemo memoizes values.' },
    ],
  },
  {
    slug: 'optimization',
    title: 'Optimization Concepts',
    level: 'Advanced',
    category: 'Performance',
    definition: 'Optimizing React apps improves speed and responsiveness.',
    analogy: 'Removing bottlenecks in traffic.',
    example: 'Memoization, lazy loading, code splitting',
    mistakes: ['Premature optimization'],
    explain30: 'Focus on performance bottlenecks and optimize renders and bundle size.',
    interviewQnA: [
      { question: 'What are React optimization techniques?', answer: 'Memoization, lazy loading, code splitting, avoiding unnecessary renders.' },
      { question: 'When to optimize?', answer: 'After identifying performance bottlenecks, not prematurely.' },
      { question: 'Does optimization affect UX?', answer: 'Yes, better performance improves user experience.' },
    ],
  },
  {
    slug: 'react-memo',
    title: 'React.memo',
    level: 'Advanced',
    category: 'Performance',
    definition: 'React.memo prevents unnecessary re-renders of functional components.',
    analogy: 'Skipping repeated work that hasn’t changed.',
    example: 'export default memo(Component);',
    mistakes: ['Wrong comparison logic', 'Memoizing heavy components unnecessarily'],
    explain30: 'Memoizes component rendering to improve performance.',
    interviewQnA: [
      { question: 'What is React.memo?', answer: 'A higher-order component that memoizes functional components.' },
      { question: 'When should you use React.memo?', answer: 'For pure components with props that rarely change.' },
      { question: 'Does React.memo memoize state?', answer: 'No, it only memoizes props and prevents re-renders.' },
    ],
  },
  {
    slug: 'error-boundaries',
    title: 'Error Boundaries',
    level: 'Advanced',
    category: 'Advanced',
    definition: 'Error Boundaries catch JavaScript errors in UI components.',
    analogy: 'Airbags in a car for runtime errors.',
    example: 'class ErrorBoundary extends React.Component { componentDidCatch(error, info) { ... } }',
    mistakes: ['Using in functional components directly without a wrapper'],
    explain30: 'Handles runtime errors gracefully and prevents app crash.',
    interviewQnA: [
      { question: 'What is an Error Boundary?', answer: 'A component that catches runtime errors in child components.' },
      { question: 'Can functional components be error boundaries?', answer: 'No, only class components can be error boundaries.' },
      { question: 'Why use Error Boundaries?', answer: 'To prevent the whole app from crashing due to errors.' },
    ],
  },
  {
    slug: 'referential-equality',
    title: 'Referential Equality',
    level: 'Advanced',
    category: 'JavaScript',
    definition: 'Objects are compared by reference, not by value.',
    analogy: 'Two houses may look identical but have different addresses.',
    example: '{} !== {}  // true',
    mistakes: ['Breaking memoization by creating new objects unnecessarily'],
    explain30: 'Important concept for React.memo and hooks dependencies.',
    interviewQnA: [
      { question: 'What is referential equality?', answer: 'Objects/arrays compared by reference, not by content.' },
      { question: 'Why is it important in React?', answer: 'Ensures hooks dependencies and memoization work correctly.' },
      { question: 'How to maintain referential equality?', answer: 'Use useMemo, useCallback, or keep objects the same reference.' },
    ],
  },
  {
    slug: 'hoc',
    title: 'Higher Order Components',
    level: 'Advanced',
    category: 'Patterns',
    definition: 'A function that takes a component and returns a new component with added functionality.',
    analogy: 'Wrapping a gift with extra features.',
    example: 'const Enhanced = withAuth(Component);',
    mistakes: ['Prop collisions', 'Overusing HOCs'],
    explain30: 'Enhances components with reusable logic.',
    interviewQnA: [
      { question: 'What is a Higher Order Component?', answer: 'A function that takes a component and returns a new component.' },
      { question: 'Why use HOC?', answer: 'To share logic across multiple components.' },
      { question: 'Difference between HOC and render props?', answer: 'HOCs wrap components; render props share logic via functions.' },
    ],
  },
  {
    slug: 'render-props',
    title: 'Render Props',
    level: 'Advanced',
    category: 'Patterns',
    definition: 'Sharing component logic via a function prop.',
    analogy: 'Giving control of rendering to the caller.',
    example: '<Data render={data => <UI />} />',
    mistakes: ['Complex JSX', 'Overcomplicating structure'],
    explain30: 'Allows code reuse via function props.',
    interviewQnA: [
      { question: 'What is Render Props?', answer: 'Sharing logic through a function prop that returns JSX.' },
      { question: 'When to use Render Props?', answer: 'When multiple components need the same behavior.' },
      { question: 'Render Props vs HOC?', answer: 'Render props use functions, HOCs wrap components.' },
    ],
  },
  {
    slug: 'compound-components',
    title: 'Compound Components',
    level: 'Advanced',
    category: 'Patterns',
    definition: 'Components that work together to share state and behavior implicitly.',
    analogy: 'Tabs and Tab components working together.',
    example: '<Tabs><Tab /></Tabs>',
    mistakes: ['Tight coupling', 'Hard to reuse separately'],
    explain30: 'Share internal state between related components.',
    interviewQnA: [
      { question: 'What are compound components?', answer: 'Components designed to work together sharing state implicitly.' },
      { question: 'Why use compound components?', answer: 'To create flexible and declarative APIs.' },
      { question: 'Example in React?', answer: 'Tabs with multiple Tab children controlled by a parent Tabs component.' },
    ],
  }
]



