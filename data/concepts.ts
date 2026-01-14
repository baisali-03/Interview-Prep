import { Concept } from '@/types/concept';

export const concepts: Concept[] = [
  {
    slug: 'jsx',
    title: 'JSX',
    level: 'Beginner',
    category: 'Core',
    definition: 'JSX is a syntax extension that lets you write HTML-like code in JavaScript.',
    analogy: 'Like mixing HTML and JS in one readable language.',
    example: `const element = <h1>Hello JSX</h1>;`,
    mistakes: [
      'Forgetting JSX is JavaScript',
      'Not using expressions inside curly braces'
    ],
    interview: 'JSX improves readability and developer experience.',
    explain30: 'JSX is syntactic sugar for React.createElement.'
  },

  {
    slug: 'components',
    title: 'Components',
    level: 'Beginner',
    category: 'Core',
    definition: 'Components are reusable pieces of UI.',
    analogy: 'Like LEGO blocks used to build an application.',
    example: `function Button() { return <button>Click</button>; }`,
    mistakes: [
      'Creating very large components',
      'Not reusing components'
    ],
    interview: 'Components help break UI into reusable units.',
    explain30: 'Components return JSX and represent UI pieces.'
  },

  {
    slug: 'props',
    title: 'Props',
    level: 'Beginner',
    category: 'Core',
    definition: 'Props are inputs passed from parent to child components.',
    analogy: 'Like function arguments.',
    example: `<User name="Alex" />`,
    mistakes: [
      'Mutating props',
      'Using props as state'
    ],
    interview: 'Props enable communication between components.',
    explain30: 'Props are read-only data passed to components.'
  },

  {
    slug: 'state',
    title: 'State',
    level: 'Beginner',
    category: 'Core',
    definition: 'State stores dynamic data inside components.',
    analogy: 'Like component memory.',
    example: `const [count, setCount] = useState(0);`,
    mistakes: [
      'Directly mutating state',
      'Creating unnecessary state'
    ],
    interview: 'State updates trigger re-render.',
    explain30: 'State holds values that change over time.'
  },

  {
    slug: 'use-state',
    title: 'useState Hook',
    level: 'Beginner',
    category: 'Hooks',
    definition: 'useState adds state to functional components.',
    analogy: 'A memory box for a component.',
    example: `const [count, setCount] = useState(0);`,
    mistakes: [
      'Mutating state directly',
      'Using state when a variable is enough'
    ],
    interview: 'useState returns state and a setter function.',
    explain30: 'useState manages local component state.'
  },

  {
    slug: 'use-effect',
    title: 'useEffect Hook',
    level: 'Beginner',
    category: 'Hooks',
    definition: 'useEffect runs side effects after render.',
    analogy: 'Doing work after painting the UI.',
    example: `useEffect(() => { fetchData(); }, []);`,
    mistakes: [
      'Missing dependency array',
      'Causing infinite loops'
    ],
    interview: 'useEffect handles side effects like API calls.',
    explain30: 'useEffect runs code after render.'
  },

  {
    slug: 'dependency-array',
    title: 'Dependency Array',
    level: 'Intermediate',
    category: 'Hooks',
    definition: 'Controls when useEffect runs.',
    analogy: 'Conditions for an alarm.',
    example: `[count]`,
    mistakes: [
      'Wrong dependencies',
      'Ignoring ESLint warnings'
    ],
    interview: 'Dependency array avoids unnecessary effects.',
    explain30: 'It defines when the effect should re-run.'
  },

  {
    slug: 'use-context',
    title: 'useContext',
    level: 'Intermediate',
    category: 'Hooks',
    definition: 'Allows sharing data without prop drilling.',
    analogy: 'A public notice board.',
    example: `useContext(AuthContext)`,
    mistakes: [
      'Overusing context',
      'Storing frequently changing values'
    ],
    interview: 'useContext consumes context values.',
    explain30: 'useContext accesses global shared data.'
  },

  {
    slug: 'use-ref',
    title: 'useRef',
    level: 'Intermediate',
    category: 'Hooks',
    definition: 'Stores mutable values without re-rendering.',
    analogy: 'Sticky note for values.',
    example: `const inputRef = useRef(null);`,
    mistakes: [
      'Using ref for UI state'
    ],
    interview: 'useRef accesses DOM or persists values.',
    explain30: 'useRef keeps mutable values across renders.'
  },

  {
    slug: 'use-memo',
    title: 'useMemo',
    level: 'Advanced',
    category: 'Performance',
    definition: 'Memoizes expensive calculations.',
    analogy: 'Remembering previous answers.',
    example: `useMemo(() => heavyCalc(), [data]);`,
    mistakes: [
      'Premature optimization'
    ],
    interview: 'useMemo optimizes performance.',
    explain30: 'useMemo caches calculated values.'
  },

  {
    slug: 'use-callback',
    title: 'useCallback',
    level: 'Advanced',
    category: 'Performance',
    definition: 'Memoizes function references.',
    analogy: 'Reusing the same remote.',
    example: `useCallback(fn, [])`,
    mistakes: [
      'Using unnecessarily'
    ],
    interview: 'useCallback prevents function recreation.',
    explain30: 'useCallback caches functions.'
  },

  {
    slug: 'react-memo',
    title: 'React.memo',
    level: 'Advanced',
    category: 'Performance',
    definition: 'Prevents unnecessary re-renders.',
    analogy: 'Skipping repeated work.',
    example: `export default memo(Component);`,
    mistakes: [
      'Wrong comparison logic'
    ],
    interview: 'React.memo optimizes pure components.',
    explain30: 'Memoizes component rendering.'
  },

  {
    slug: 'error-boundaries',
    title: 'Error Boundaries',
    level: 'Advanced',
    category: 'Advanced',
    definition: 'Catches JavaScript errors in UI.',
    analogy: 'Airbags in a car.',
    example: 'componentDidCatch',
    mistakes: [
      'Using in functional components directly'
    ],
    interview: 'Error boundaries prevent app crashes.',
    explain30: 'Handles runtime errors gracefully.'
  },
  {
  slug: 'closures',
  title: 'Closures',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'A closure is formed when a function remembers variables from its outer scope even after the outer function has finished execution.',
  analogy: 'Like a backpack that a function carries with it wherever it goes.',
  example: `
function counter() {
  let count = 0;
  return () => ++count;
}
const inc = counter();
inc(); // 1
inc(); // 2
`,
  mistakes: ['Memory leaks due to unnecessary closures'],
  interview: 'Closures are used in hooks, callbacks, and event handlers.',
  explain30: 'Closures allow functions to access variables from their lexical scope.'
},
{
  slug: 'lexical-scope',
  title: 'Lexical Scope',
  level: 'Beginner',
  category: 'JavaScript',
  definition: 'Scope determined by code location, not runtime.',
  analogy: 'Like family rules decided at birth.',
  example: `
function outer() {
  let a = 10;
  function inner() {
    console.log(a);
  }
}
`,
  mistakes: ['Confusing with dynamic scope'],
  interview: 'JavaScript uses lexical scoping.',
  explain30: 'Scope is fixed when code is written.'
},
{
  slug: 'hoisting',
  title: 'Hoisting',
  level: 'Beginner',
  category: 'JavaScript',
  definition: 'JavaScript moves declarations to the top during compilation.',
  analogy: 'Reading headings before the chapter.',
  example: `
console.log(a); // undefined
var a = 10;
`,
  mistakes: ['Assuming let/const behave same as var'],
  interview: 'Only declarations are hoisted.',
  explain30: 'Declarations are hoisted, not initializations.'
},
{
  slug: 'event-loop',
  title: 'Event Loop',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'Handles async operations in JavaScript.',
  analogy: 'Restaurant waiter managing orders.',
  example: `setTimeout(() => console.log("Hi"), 0);`,
  mistakes: ['Misunderstanding async execution'],
  interview: 'Event loop handles call stack and task queue.',
  explain30: 'It enables non-blocking async behavior.'
},
{
  slug: 'call-stack',
  title: 'Call Stack & Memory Heap',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'Call stack tracks function calls; heap stores objects.',
  analogy: 'Stack of plates and warehouse.',
  example: 'Function calls push/pop stack',
  mistakes: ['Stack overflow'],
  interview: 'JS is single-threaded.',
  explain30: 'Stack executes, heap stores data.'
},
{
  slug: 'currying',
  title: 'Currying',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'Breaking a function into smaller functions.',
  analogy: 'Ordering food step by step.',
  example: `
const add = a => b => a + b;
add(2)(3);
`,
  mistakes: ['Overcomplicating logic'],
  interview: 'Used in functional programming.',
  explain30: 'Transforms functions into chained calls.'
},
{
  slug: 'debounce',
  title: 'Debounce',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'Delays execution until activity stops.',
  analogy: 'Waiting before answering a question.',
  example: 'Search input optimization',
  mistakes: ['Wrong delay'],
  interview: 'Used in search & resize events.',
  explain30: 'Runs function after delay.'
},
{
  slug: 'throttle',
  title: 'Throttle',
  level: 'Intermediate',
  category: 'JavaScript',
  definition: 'Limits function execution rate.',
  analogy: 'Speed limiter in vehicles.',
  example: 'Scroll event',
  mistakes: ['Confusing with debounce'],
  interview: 'Used in scrolling.',
  explain30: 'Executes at fixed intervals.'
},
{
  slug: 'immutability',
  title: 'Immutability',
  level: 'Beginner',
  category: 'JavaScript',
  definition: 'Data should not be modified directly.',
  analogy: 'Making copies instead of editing originals.',
  example: `setArr([...arr, 4])`,
  mistakes: ['Direct mutation'],
  interview: 'React relies on immutability.',
  explain30: 'Create new data instead of modifying.'
},
{
  slug: 'referential-equality',
  title: 'Referential Equality',
  level: 'Advanced',
  category: 'JavaScript',
  definition: 'Objects compared by reference, not value.',
  analogy: 'Same house address vs same design.',
  example: `{} !== {}  // true`,
  mistakes: ['Breaking memoization'],
  interview: 'Important for React.memo.',
  explain30: 'Objects compare by reference.'
},
{
  slug: 'hoc',
  title: 'Higher Order Components',
  level: 'Advanced',
  category: 'Patterns',
  definition: 'A function that takes a component and returns a new component.',
  analogy: 'Wrapping a gift.',
  example: `withAuth(Component)`,
  mistakes: ['Prop collision'],
  interview: 'Used for cross-cutting concerns.',
  explain30: 'Enhances components.'
},
{
  slug: 'render-props',
  title: 'Render Props',
  level: 'Advanced',
  category: 'Patterns',
  definition: 'Sharing logic via a render function.',
  analogy: 'Giving control to the caller.',
  example: `<Data render={data => <UI />} />`,
  mistakes: ['Complex JSX'],
  interview: 'Alternative to HOC.',
  explain30: 'Logic via function props.'
},
{
  slug: 'compound-components',
  title: 'Compound Components',
  level: 'Advanced',
  category: 'Patterns',
  definition: 'Components that work together implicitly.',
  analogy: 'Tabs system.',
  example: `<Tabs><Tab /></Tabs>`,
  mistakes: ['Tight coupling'],
  interview: 'Used in UI libraries.',
  explain30: 'Shared internal state.'
},
{
  slug: 'container-presentational',
  title: 'Container–Presentational Pattern',
  level: 'Intermediate',
  category: 'Patterns',
  definition: 'Separates logic from UI.',
  analogy: 'Chef vs waiter.',
  example: 'Data vs UI components',
  mistakes: ['Over abstraction'],
  interview: 'Improves readability.',
  explain30: 'Logic and UI separation.'
},
{
  slug: 'custom-hook-pattern',
  title: 'Custom Hook Pattern',
  level: 'Intermediate',
  category: 'Patterns',
  definition: 'Extract reusable hook logic.',
  analogy: 'Reusable recipe.',
  example: `useFetch()`,
  mistakes: ['Breaking hook rules'],
  interview: 'Promotes reuse.',
  explain30: 'Reusable hook logic.'
}

];
