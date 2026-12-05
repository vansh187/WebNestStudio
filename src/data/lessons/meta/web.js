// Learning objectives, official documentation and cross-links for the HTML, CSS, JavaScript and
// React courses. References point at MDN Web Docs, the WHATWG HTML standard, W3C/WAI, react.dev and
// the official documentation of the tools each lesson uses.
const MDN = 'https://developer.mozilla.org/en-US/docs/'
const EL = `${MDN}Web/HTML/Reference/Elements/`
const CSS = `${MDN}Web/CSS/`
const JS = `${MDN}Web/JavaScript/`
const API = `${MDN}Web/API/`
const REACT = 'https://react.dev/'
const css = (slug) => `lesson_css_${slug.replace(/-/g, '_')}`
const js = (slug) => `lesson_javascript_${slug.replace(/-/g, '_')}`
const react = (slug) => `lesson_react_${slug.replace(/-/g, '_')}`

export const htmlMeta = {
  'setting-up-your-editor-and-browser-devtools': {
    objectives: [
      'Set up VS Code with automatic browser refresh on save',
      'Inspect a page with the Elements, Console and Network panels',
      'Remember that DevTools edits are temporary and fix the source file',
    ],
    references: [
      { label: 'Chrome DevTools overview', url: 'https://developer.chrome.com/docs/devtools/overview' },
      { label: 'VS Code: HTML in Visual Studio Code', url: 'https://code.visualstudio.com/docs/languages/html' },
    ],
  },
  'document-structure': {
    objectives: [
      'Start every page with the HTML5 doctype',
      'Place metadata in head and visible content in body',
      'Set the page language with the lang attribute',
    ],
    references: [
      { label: 'MDN: the <html> element', url: `${EL}html` },
      { label: 'MDN glossary: doctype', url: `${MDN}Glossary/Doctype` },
    ],
  },
  'semantic-html': {
    objectives: [
      'Mark up page regions with header, nav, main, article, section and footer',
      'Use div only when no semantic element fits',
      'Explain how semantic structure helps screen readers and search engines',
    ],
    references: [
      { label: 'MDN glossary: semantics in HTML', url: `${MDN}Glossary/Semantics` },
      { label: 'HTML Standard: sections', url: 'https://html.spec.whatwg.org/multipage/sections.html' },
    ],
  },
  headings: {
    objectives: [
      'Outline a page with h1 to h6 by meaning, not by size',
      'Avoid skipping heading levels',
      'Style headings with CSS instead of choosing a level for its look',
    ],
    references: [
      { label: 'MDN: heading elements', url: `${EL}Heading_Elements` },
    ],
  },
  links: {
    objectives: [
      'Link to other sites and pages with absolute and relative URLs',
      'Open new tabs safely with rel="noopener noreferrer"',
      'Jump within a page and start email or phone links',
    ],
    references: [
      { label: 'MDN: the <a> element', url: `${EL}a` },
      { label: 'MDN: rel="noopener"', url: `${MDN}Web/HTML/Reference/Attributes/rel/noopener` },
    ],
  },
  metadata: {
    objectives: [
      'Add the charset and viewport meta tags every page needs',
      'Write a page title and meta description',
      'Explain how invisible metadata shapes search results and mobile rendering',
    ],
    references: [
      { label: 'MDN: the <meta> element', url: `${EL}meta` },
      { label: 'MDN: viewport meta tag', url: `${EL}meta/name/viewport` },
      { label: 'MDN: the <title> element', url: `${EL}title` },
    ],
  },
  images: {
    objectives: [
      'Add images with meaningful alt text, or empty alt for decoration',
      'Reserve space with width and height to reduce layout shift',
      'Serve the right image size with srcset',
    ],
    references: [
      { label: 'MDN: the <img> element', url: `${EL}img` },
      { label: 'MDN: responsive images', url: `${MDN}Web/HTML/Guides/Responsive_images` },
    ],
  },
  lists: {
    objectives: [
      'Choose an unordered or ordered list by whether order matters',
      'Nest lists correctly inside list items',
      'Mark up terms and definitions with dl, dt and dd',
    ],
    references: [
      { label: 'MDN: the <ul> element', url: `${EL}ul` },
      { label: 'MDN: the <ol> element', url: `${EL}ol` },
      { label: 'MDN: the <dl> element', url: `${EL}dl` },
    ],
  },
  tables: {
    objectives: [
      'Structure data tables with thead, tbody, tfoot, th and td',
      'Connect data cells to headers with scope',
      'Keep tables for data and use CSS for layout',
    ],
    references: [
      { label: 'MDN: the <table> element', url: `${EL}table` },
      { label: 'MDN: the <th> element', url: `${EL}th` },
    ],
  },
  media: {
    objectives: [
      'Embed video and audio with native controls',
      'Offer several formats with source elements',
      'Explain why browsers block autoplay with sound',
    ],
    references: [
      { label: 'MDN: the <video> element', url: `${EL}video` },
      { label: 'MDN: the <audio> element', url: `${EL}audio` },
      { label: 'MDN: autoplay guide for media', url: `${MDN}Web/Media/Guides/Autoplay` },
    ],
  },
  'iframe-concepts': {
    objectives: [
      'Embed videos, maps and widgets with iframe',
      'Restrict embedded content with the sandbox attribute',
      'Give iframes a title and lazy-load off-screen ones',
    ],
    references: [
      { label: 'MDN: the <iframe> element', url: `${EL}iframe` },
    ],
  },
  forms: {
    objectives: [
      'Set where and how a form submits with action and method',
      'Choose GET or POST for the data being sent',
      'Give every field a name so its value is submitted',
    ],
    references: [
      { label: 'MDN: the <form> element', url: `${EL}form` },
      { label: 'MDN: sending form data', url: `${MDN}Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data` },
    ],
  },
  inputs: {
    objectives: [
      'Pick the input type that gives the right behaviour and mobile keyboard',
      'Group radio buttons by name and use independent checkboxes',
      'Label every control and group related ones with fieldset and legend',
    ],
    references: [
      { label: 'MDN: the <input> element', url: `${EL}input` },
      { label: 'MDN: the <label> element', url: `${EL}label` },
      { label: 'MDN: the <fieldset> element', url: `${EL}fieldset` },
    ],
  },
  validation: {
    objectives: [
      'Validate fields with required, pattern, min, max and length limits',
      'Style invalid fields with :invalid',
      'Explain why the server must validate again',
    ],
    references: [
      { label: 'MDN: client-side form validation', url: `${MDN}Learn_web_development/Extensions/Forms/Form_validation` },
      { label: 'MDN: constraint validation', url: `${MDN}Web/HTML/Guides/Constraint_validation` },
    ],
  },
  accessibility: {
    objectives: [
      'Build accessibility on semantic HTML and native controls',
      'Make every interactive element work from the keyboard',
      'Use ARIA attributes only where native HTML cannot express the meaning',
    ],
    references: [
      { label: 'MDN: accessibility', url: `${MDN}Web/Accessibility` },
      { label: 'W3C: using ARIA', url: 'https://www.w3.org/TR/using-aria/' },
    ],
  },
  'seo-basics': {
    objectives: [
      'Signal a page\'s topic with its title and headings',
      'Write meta descriptions that earn clicks',
      'Prevent duplicate content with a canonical link',
    ],
    references: [
      { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
      { label: 'Google Search Central: canonical URLs', url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls' },
    ],
  },
  'best-practices': {
    objectives: [
      'Indent and nest markup so structure is easy to read',
      'Close elements correctly and leave void elements unclosed',
      'Validate markup with the W3C validator',
    ],
    references: [
      { label: 'W3C Markup Validation Service', url: 'https://validator.w3.org/' },
      { label: 'MDN glossary: void element', url: `${MDN}Glossary/Void_element` },
    ],
  },
  'web-components-basics': {
    objectives: [
      'Name the three standards behind Web Components',
      'Register a custom element with a hyphenated tag name',
      'Encapsulate markup and styles with Shadow DOM',
    ],
    references: [
      { label: 'MDN: Web Components', url: `${API}Web_components` },
      { label: 'MDN: using custom elements', url: `${API}Web_components/Using_custom_elements` },
      { label: 'MDN: using shadow DOM', url: `${API}Web_components/Using_shadow_DOM` },
    ],
  },
}

export const cssMeta = {
  'setting-up-a-css-workflow': {
    objectives: [
      'Link a stylesheet and resolve its path correctly',
      'Live-edit styles and trace rules in the DevTools Styles and Computed panes',
      'Describe what a preprocessor such as Sass adds',
    ],
    references: [
      { label: 'MDN: the <link> element', url: `${EL}link` },
      { label: 'Chrome DevTools: view and change CSS', url: 'https://developer.chrome.com/docs/devtools/css' },
      { label: 'Sass basics', url: 'https://sass-lang.com/guide/' },
    ],
  },
  selectors: {
    objectives: [
      'Target elements with type, class, ID and universal selectors',
      'Match elements by attribute',
      'Express relationships with descendant, child and sibling combinators',
    ],
    references: [
      { label: 'MDN: CSS selectors', url: `${CSS}Guides/Selectors` },
      { label: 'MDN: attribute selectors', url: `${CSS}Reference/Selectors/Attribute_selectors` },
    ],
  },
  cascade: {
    objectives: [
      'Resolve conflicts by origin and importance, then specificity, then order',
      'Predict the effect of !important',
      'Tell the cascade from inheritance',
    ],
    references: [
      { label: 'MDN: introduction to the CSS cascade', url: `${CSS}Guides/Cascade/Introduction` },
      { label: 'MDN: inheritance', url: `${CSS}Guides/Cascade/Inheritance` },
    ],
    seeAlso: [{ label: 'CSS: calculating specificity', lessonId: css('specificity') }],
  },
  specificity: {
    objectives: [
      'Calculate the specificity of a selector',
      'Predict which rule wins when specificity ties',
      'Keep specificity low and consistent with classes',
    ],
    references: [
      { label: 'MDN: specificity', url: `${CSS}Guides/Cascade/Specificity` },
    ],
    seeAlso: [{ label: 'CSS: how the cascade orders rules', lessonId: css('cascade') }],
  },
  'box-model': {
    objectives: [
      'Name the layers of the box model',
      'Compare content-box and border-box sizing',
      'Predict when vertical margins collapse',
    ],
    references: [
      { label: 'MDN: introduction to the box model', url: `${CSS}Guides/Box_model/Introduction` },
      { label: 'MDN: mastering margin collapsing', url: `${CSS}Guides/Box_model/Margin_collapsing` },
    ],
  },
  units: {
    objectives: [
      'Tell absolute px from relative em, rem, %, vw and vh',
      'Explain why rem never compounds while em does',
      'Choose units for type, spacing and fluid widths',
    ],
    references: [
      { label: 'MDN: CSS values and units', url: `${CSS}Guides/Values_and_units` },
    ],
  },
  typography: {
    objectives: [
      'Control text with font-family, font-size, line-height and font-weight',
      'Load custom fonts with @font-face and font-display: swap',
      'Use unitless line-height for readable body text',
    ],
    references: [
      { label: 'MDN: @font-face', url: `${CSS}Reference/At-rules/@font-face` },
      { label: 'MDN: line-height', url: `${CSS}Reference/Properties/line-height` },
    ],
  },
  positioning: {
    objectives: [
      'Compare static, relative, absolute, fixed and sticky positioning',
      'Find the containing block of an absolutely positioned element',
    ],
    references: [
      { label: 'MDN: position', url: `${CSS}Reference/Properties/position` },
      { label: 'MDN: containing block', url: `${CSS}Guides/Display/Containing_block` },
    ],
  },
  display: {
    objectives: [
      'Compare block, inline and inline-block boxes',
      'Hide elements with display: none or visibility: hidden and know the difference',
    ],
    references: [
      { label: 'MDN: display', url: `${CSS}Reference/Properties/display` },
    ],
  },
  flexbox: {
    objectives: [
      'Lay out items along one axis with display: flex',
      'Align items with justify-content and align-items',
      'Size items with flex-grow, flex-shrink and flex-basis',
    ],
    references: [
      { label: 'MDN: basic concepts of flexbox', url: `${CSS}Guides/Flexible_box_layout/Basic_concepts` },
    ],
    seeAlso: [{ label: 'CSS: two-dimensional layout with Grid', lessonId: css('grid') }],
  },
  grid: {
    objectives: [
      'Define rows and columns with grid-template-columns and grid-template-rows',
      'Share space with the fr unit',
      'Name layout regions with grid-template-areas',
    ],
    references: [
      { label: 'MDN: basic concepts of grid layout', url: `${CSS}Guides/Grid_layout/Basic_concepts` },
      { label: 'MDN: grid template areas', url: `${CSS}Guides/Grid_layout/Grid_template_areas` },
    ],
    seeAlso: [{ label: 'CSS: one-dimensional layout with Flexbox', lessonId: css('flexbox') }],
  },
  'responsive-design': {
    objectives: [
      'Design mobile-first and add enhancements for larger screens',
      'Build fluid layouts with relative units',
      'Make images and media scale with max-width: 100%',
    ],
    references: [
      { label: 'MDN: responsive web design', url: `${MDN}Learn_web_development/Core/CSS_layout/Responsive_Design` },
    ],
    seeAlso: [{ label: 'CSS: writing media queries', lessonId: css('media-queries') }],
  },
  'media-queries': {
    objectives: [
      'Apply styles conditionally with @media',
      'Choose min-width or max-width breakpoints',
      'Combine conditions and test orientation and colour scheme',
    ],
    references: [
      { label: 'MDN: using media queries', url: `${CSS}Guides/Media_queries/Using` },
    ],
    seeAlso: [{ label: 'CSS: the responsive design approach', lessonId: css('responsive-design') }],
  },
  variables: {
    objectives: [
      'Declare custom properties and read them with var()',
      'Provide fallbacks and override variables for theming',
      'Explain how custom properties differ from preprocessor variables',
    ],
    references: [
      { label: 'MDN: using CSS custom properties', url: `${CSS}Guides/Cascading_variables/Using_custom_properties` },
    ],
  },
  transitions: {
    objectives: [
      'Animate property changes with the transition properties',
      'Transition several properties independently',
      'Prefer transform and opacity for smooth performance',
    ],
    references: [
      { label: 'MDN: using CSS transitions', url: `${CSS}Guides/Transitions/Using` },
    ],
  },
  transforms: {
    objectives: [
      'Move, rotate, scale and skew elements',
      'Explain why transforms do not affect surrounding layout',
      'Change the pivot point with transform-origin',
    ],
    references: [
      { label: 'MDN: using CSS transforms', url: `${CSS}Guides/Transforms/Using` },
      { label: 'MDN: transform-origin', url: `${CSS}Reference/Properties/transform-origin` },
    ],
  },
  animations: {
    objectives: [
      'Define keyframe animations with @keyframes',
      'Control playback with the animation properties',
      'Keep the final state with animation-fill-mode',
    ],
    references: [
      { label: 'MDN: using CSS animations', url: `${CSS}Guides/Animations/Using` },
    ],
  },
  'pseudo-classes-elements': {
    objectives: [
      'Style states and positions with pseudo-classes',
      'Add decorative content with ::before and ::after',
    ],
    references: [
      { label: 'MDN: pseudo-classes', url: `${CSS}Reference/Selectors/Pseudo-classes` },
      { label: 'MDN: pseudo-elements', url: `${CSS}Reference/Selectors/Pseudo-elements` },
    ],
  },
  architecture: {
    objectives: [
      'Name classes with the BEM convention',
      'Keep selectors flat and component-scoped',
      'Treat deeply nested selectors as a design smell',
    ],
    references: [
      { label: 'MDN: organizing your CSS', url: `${MDN}Learn_web_development/Core/Styling_basics/Organizing` },
    ],
  },
  accessibility: {
    objectives: [
      'Meet the WCAG contrast ratios for text',
      'Show keyboard focus clearly with :focus-visible',
      'Respect reduced-motion preferences',
    ],
    references: [
      { label: 'WCAG 2.2: contrast (minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
      { label: 'MDN: :focus-visible', url: `${CSS}Reference/Selectors/:focus-visible` },
      { label: 'MDN: prefers-reduced-motion', url: `${CSS}Reference/At-rules/@media/prefers-reduced-motion` },
    ],
  },
  'container-queries': {
    objectives: [
      'Make a container queryable with container-type',
      'Style components by their container size with @container',
      'Build components that adapt wherever they are placed',
    ],
    references: [
      { label: 'MDN: container size and style queries', url: `${CSS}Guides/Containment/Container_queries` },
    ],
  },
}

export const javascriptMeta = {
  'setting-up-a-javascript-environment': {
    objectives: [
      'Experiment in the browser console',
      'Install Node.js and run a script with node',
      'Install packages and run scripts with npm',
    ],
    references: [
      { label: 'Node.js: introduction to Node.js', url: 'https://nodejs.org/learn/getting-started/introduction-to-nodejs' },
      { label: 'npm: package.json', url: 'https://docs.npmjs.com/cli/v11/configuring-npm/package-json/' },
    ],
  },
  syntax: {
    objectives: [
      'Read programs as statements built from expressions',
      'Avoid automatic semicolon insertion surprises',
      'Write comments and respect case sensitivity',
    ],
    references: [
      { label: 'MDN: grammar and types', url: `${JS}Guide/Grammar_and_types` },
      { label: 'MDN: automatic semicolon insertion', url: `${JS}Reference/Lexical_grammar#automatic_semicolon_insertion` },
    ],
  },
  variables: {
    objectives: [
      'Compare var, let and const',
      'Explain hoisting and the temporal dead zone',
      'Explain why const objects can still be changed',
    ],
    references: [
      { label: 'MDN: let', url: `${JS}Reference/Statements/let` },
      { label: 'MDN: const', url: `${JS}Reference/Statements/const` },
    ],
    seeAlso: [{ label: 'JavaScript: global, function and block scope', lessonId: js('scope') }],
  },
  types: {
    objectives: [
      'Name the seven primitive types',
      'Check types with typeof and know its null quirk',
      'Compare values with === instead of ==',
    ],
    references: [
      { label: 'MDN: JavaScript data types and data structures', url: `${JS}Guide/Data_structures` },
      { label: 'MDN: equality comparisons and sameness', url: `${JS}Guide/Equality_comparisons_and_sameness` },
    ],
  },
  functions: {
    objectives: [
      'Tell function declarations, expressions and arrow functions apart',
      'Explain how arrow functions treat this',
      'Use default and rest parameters',
    ],
    references: [
      { label: 'MDN: functions guide', url: `${JS}Guide/Functions` },
      { label: 'MDN: arrow function expressions', url: `${JS}Reference/Functions/Arrow_functions` },
    ],
  },
  'arrays-objects': {
    objectives: [
      'Transform, select and accumulate arrays with map, filter and reduce',
      'Access object properties with dot and bracket notation',
      'Unpack arrays and objects with destructuring',
    ],
    references: [
      { label: 'MDN: Array', url: `${JS}Reference/Global_Objects/Array` },
      { label: 'MDN: destructuring', url: `${JS}Reference/Operators/Destructuring` },
    ],
  },
  scope: {
    objectives: [
      'Tell global, function and block scope apart',
      'Trace a variable lookup along the scope chain',
      'Recognise when an inner variable shadows an outer one',
    ],
    references: [
      { label: 'MDN glossary: scope', url: `${MDN}Glossary/Scope` },
    ],
    seeAlso: [
      { label: 'JavaScript: var, let and const', lessonId: js('variables') },
      { label: 'JavaScript: closures', lessonId: js('closures') },
    ],
  },
  closures: {
    objectives: [
      'Explain how an inner function keeps access to outer variables',
      'Show that closures see live values, not snapshots',
      'Keep private state with closures',
    ],
    references: [
      { label: 'MDN: closures', url: `${JS}Guide/Closures` },
    ],
  },
  classes: {
    objectives: [
      'Define classes with constructors and shared methods',
      'Inherit with extends and call super() before using this',
      'Explain classes as syntax over prototypes',
    ],
    references: [
      { label: 'MDN: classes', url: `${JS}Reference/Classes` },
      { label: 'MDN: inheritance and the prototype chain', url: `${JS}Guide/Inheritance_and_the_prototype_chain` },
    ],
  },
  'modern-es-features': {
    objectives: [
      'Build strings with template literals',
      'Read nested values safely with optional chaining',
      'Supply defaults with ?? instead of ||',
    ],
    references: [
      { label: 'MDN: template literals', url: `${JS}Reference/Template_literals` },
      { label: 'MDN: optional chaining', url: `${JS}Reference/Operators/Optional_chaining` },
      { label: 'MDN: nullish coalescing', url: `${JS}Reference/Operators/Nullish_coalescing` },
    ],
  },
  'event-loop-concepts': {
    objectives: [
      'Explain the single call stack and run-to-completion',
      'Predict the order of microtasks and macrotasks',
      'Explain what setTimeout(fn, 0) really guarantees',
    ],
    references: [
      { label: 'MDN: JavaScript execution model', url: `${JS}Reference/Execution_model` },
      { label: 'MDN: using microtasks', url: `${API}HTML_DOM_API/Microtask_guide` },
    ],
  },
  dom: {
    objectives: [
      'Find elements with querySelector and querySelectorAll',
      'Change text safely with textContent instead of innerHTML',
      'Create and insert new elements',
    ],
    references: [
      { label: 'MDN: introduction to the DOM', url: `${API}Document_Object_Model` },
      { label: 'MDN: querySelector', url: `${API}Document/querySelector` },
    ],
  },
  events: {
    objectives: [
      'Attach handlers with addEventListener and its options',
      'Explain capturing and bubbling',
      'Handle many elements with one delegated listener',
    ],
    references: [
      { label: 'MDN: addEventListener', url: `${API}EventTarget/addEventListener` },
      { label: 'MDN: event bubbling', url: `${MDN}Learn_web_development/Core/Scripting/Event_bubbling` },
    ],
  },
  modules: {
    objectives: [
      'Export and import named and default values',
      'Explain module scope, strict mode and single evaluation',
      'Load modules in browsers and in Node.js',
    ],
    references: [
      { label: 'MDN: JavaScript modules', url: `${JS}Guide/Modules` },
      { label: 'Node.js: ECMAScript modules', url: 'https://nodejs.org/api/esm.html' },
    ],
  },
  'local-storage': {
    objectives: [
      'Tell localStorage from sessionStorage',
      'Store objects with JSON.stringify and JSON.parse',
      'Keep sensitive data out of Web Storage',
    ],
    references: [
      { label: 'MDN: using the Web Storage API', url: `${API}Web_Storage_API/Using_the_Web_Storage_API` },
    ],
  },
  promises: {
    objectives: [
      'Explain the states of a Promise',
      'Chain then, catch and finally',
      'Combine promises with Promise.all and Promise.allSettled',
    ],
    references: [
      { label: 'MDN: using promises', url: `${JS}Guide/Using_promises` },
      { label: 'MDN: Promise.all', url: `${JS}Reference/Global_Objects/Promise/all` },
    ],
    seeAlso: [{ label: 'JavaScript: the same flows with async/await', lessonId: js('async-await') }],
  },
  'async-await': {
    objectives: [
      'Write async functions and await promises',
      'Handle rejections with try and catch',
      'Run independent awaits concurrently with Promise.all',
    ],
    references: [
      { label: 'MDN: async function', url: `${JS}Reference/Statements/async_function` },
      { label: 'MDN: await', url: `${JS}Reference/Operators/await` },
    ],
    seeAlso: [{ label: 'JavaScript: promise basics and combinators', lessonId: js('promises') }],
  },
  fetch: {
    objectives: [
      'Request data with fetch and read the JSON body',
      'Check response.ok because fetch resolves on HTTP errors',
      'Send JSON with POST and PUT',
    ],
    references: [
      { label: 'MDN: using the Fetch API', url: `${API}Fetch_API/Using_Fetch` },
      { label: 'MDN: Response.ok', url: `${API}Response/ok` },
    ],
  },
  'error-handling': {
    objectives: [
      'Recover from errors with try, catch and finally',
      'Throw Error objects instead of strings',
      'Create custom error classes and test them with instanceof',
    ],
    references: [
      { label: 'MDN: try...catch', url: `${JS}Reference/Statements/try...catch` },
      { label: 'MDN: Error', url: `${JS}Reference/Global_Objects/Error` },
    ],
  },
  debugging: {
    objectives: [
      'Log purposefully with console.warn, console.error, console.table and groups',
      'Pause and inspect code with breakpoints and the debugger statement',
      'Pick the right DevTools panel for the problem',
    ],
    references: [
      { label: 'Chrome DevTools: debug JavaScript', url: 'https://developer.chrome.com/docs/devtools/javascript' },
      { label: 'MDN: console', url: `${API}console` },
    ],
  },
  'testing-fundamentals': {
    objectives: [
      'Structure tests as arrange, act, assert',
      'Write tests with describe, test and expect in Jest or Vitest',
      'Keep unit tests isolated and deterministic',
    ],
    references: [
      { label: 'Vitest: getting started', url: 'https://vitest.dev/guide/' },
      { label: 'Jest: getting started', url: 'https://jestjs.io/docs/getting-started' },
    ],
    seeAlso: [{ label: 'Advanced Java: unit testing with JUnit', lessonId: 'lesson_advanced_java_unit_testing_with_junit' }],
  },
  'introduction-to-typescript': {
    objectives: [
      'Explain how TypeScript relates to JavaScript',
      'Annotate variables, parameters and arrays',
      'Describe object shapes with interfaces',
    ],
    references: [
      { label: 'TypeScript handbook: everyday types', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html' },
      { label: 'TypeScript for JavaScript programmers', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html' },
    ],
    seeAlso: [{ label: 'React: TypeScript in React components', lessonId: react('typescript-in-react') }],
  },
}

export const reactMeta = {
  'setting-up-a-react-project': {
    objectives: [
      'Scaffold a React project with Vite',
      'Find the entry point and root component',
      'Explain why Create React App is no longer the recommended start',
    ],
    references: [
      { label: 'Vite: getting started', url: 'https://vite.dev/guide/' },
      { label: 'React: build a React app from scratch', url: `${REACT}learn/build-a-react-app-from-scratch` },
    ],
  },
  jsx: {
    objectives: [
      'Explain what JSX compiles to',
      'Embed JavaScript expressions with curly braces',
      'Group siblings with fragments and write JSX attributes correctly',
    ],
    references: [
      { label: 'React: writing markup with JSX', url: `${REACT}learn/writing-markup-with-jsx` },
      { label: 'React: JavaScript in JSX with curly braces', url: `${REACT}learn/javascript-in-jsx-with-curly-braces` },
    ],
  },
  components: {
    objectives: [
      'Write function components that return JSX',
      'Compose a UI from a tree of components',
      'Define components at the top level, never inside other components',
    ],
    references: [
      { label: 'React: your first component', url: `${REACT}learn/your-first-component` },
      { label: 'React: importing and exporting components', url: `${REACT}learn/importing-and-exporting-components` },
    ],
  },
  props: {
    objectives: [
      'Pass data from parent to child with props',
      'Treat props as read-only and give them defaults',
      'Nest content with the children prop',
    ],
    references: [
      { label: 'React: passing props to a component', url: `${REACT}learn/passing-props-to-a-component` },
    ],
  },
  state: {
    objectives: [
      'Hold component memory with useState',
      'Update state through the setter instead of mutating it',
      'Explain why each component instance has its own state',
    ],
    references: [
      { label: 'React: state, a component\'s memory', url: `${REACT}learn/state-a-components-memory` },
      { label: 'React: useState', url: `${REACT}reference/react/useState` },
    ],
  },
  events: {
    objectives: [
      'Attach handlers with camelCase event props',
      'Stop default browser behaviour with preventDefault()',
      'Pass arguments to handlers with inline arrow functions',
    ],
    references: [
      { label: 'React: responding to events', url: `${REACT}learn/responding-to-events` },
    ],
  },
  'conditional-rendering': {
    objectives: [
      'Choose between two outputs with the ternary operator',
      'Render optional content with && and avoid the 0 pitfall',
      'Return null to render nothing',
    ],
    references: [
      { label: 'React: conditional rendering', url: `${REACT}learn/conditional-rendering` },
    ],
  },
  'lists-keys': {
    objectives: [
      'Render lists from arrays with map()',
      'Give every list item a unique, stable key',
      'Explain why array indexes make poor keys',
    ],
    references: [
      { label: 'React: rendering lists', url: `${REACT}learn/rendering-lists` },
    ],
    seeAlso: [{ label: 'React: keys and other performance techniques', lessonId: react('performance') }],
  },
  forms: {
    objectives: [
      'Build controlled inputs bound to state',
      'Read uncontrolled inputs through a ref',
      'Handle checkboxes and form submission correctly',
    ],
    references: [
      { label: 'React: <input>', url: `${REACT}reference/react-dom/components/input` },
      { label: 'React: reacting to input with state', url: `${REACT}learn/reacting-to-input-with-state` },
    ],
  },
  hooks: {
    objectives: [
      'Explain what hooks give function components',
      'Follow the rules of hooks',
      'Explain why hook call order must stay the same on every render',
    ],
    references: [
      { label: 'React: rules of hooks', url: `${REACT}reference/rules/rules-of-hooks` },
      { label: 'React: built-in hooks', url: `${REACT}reference/react/hooks` },
    ],
    seeAlso: [{ label: 'React: writing custom hooks', lessonId: react('custom-hooks') }],
  },
  useeffect: {
    objectives: [
      'Run side effects after render with useEffect',
      'Control re-runs with the dependency array',
      'Clean up subscriptions and timers',
    ],
    references: [
      { label: 'React: useEffect', url: `${REACT}reference/react/useEffect` },
      { label: 'React: synchronizing with effects', url: `${REACT}learn/synchronizing-with-effects` },
    ],
    seeAlso: [{ label: 'React: fetching data from APIs', lessonId: react('api-integration') }],
  },
  'usememo-usecallback-concepts': {
    objectives: [
      'Memoize values with useMemo and functions with useCallback',
      'Explain how reference equality causes extra renders',
      'Pair useCallback with a memoized child',
    ],
    references: [
      { label: 'React: useMemo', url: `${REACT}reference/react/useMemo` },
      { label: 'React: useCallback', url: `${REACT}reference/react/useCallback` },
    ],
    seeAlso: [{ label: 'React: performance techniques together', lessonId: react('performance') }],
  },
  'custom-hooks': {
    objectives: [
      'Extract reusable stateful logic into a custom hook',
      'Follow the rules of hooks inside custom hooks',
    ],
    references: [
      { label: 'React: reusing logic with custom hooks', url: `${REACT}learn/reusing-logic-with-custom-hooks` },
    ],
    seeAlso: [{ label: 'React: hook basics and rules', lessonId: react('hooks') }],
  },
  context: {
    objectives: [
      'Share data deeply with createContext, a provider and useContext',
      'Pick data that suits context, such as theme, user or locale',
      'Limit re-renders by memoizing and splitting context values',
    ],
    references: [
      { label: 'React: passing data deeply with context', url: `${REACT}learn/passing-data-deeply-with-context` },
      { label: 'React: useContext', url: `${REACT}reference/react/useContext` },
    ],
  },
  routing: {
    objectives: [
      'Map URLs to components with React Router',
      'Navigate with Link, NavLink and useNavigate',
      'Read URL parameters and add a not-found route',
    ],
    references: [
      { label: 'React Router: routing', url: 'https://reactrouter.com/start/declarative/routing' },
      { label: 'React Router: navigating', url: 'https://reactrouter.com/start/declarative/navigating' },
    ],
  },
  'api-integration': {
    objectives: [
      'Fetch data inside an effect',
      'Track loading, data and error states separately',
      'Ignore or cancel stale requests',
    ],
    references: [
      { label: 'React: fetching data in effects', url: `${REACT}learn/synchronizing-with-effects#fetching-data` },
      { label: 'React: you might not need an effect', url: `${REACT}learn/you-might-not-need-an-effect` },
    ],
    seeAlso: [{ label: 'React: how useEffect works', lessonId: react('useeffect') }],
  },
  'state-management-concepts': {
    objectives: [
      'Keep state local until it needs sharing',
      'Lift state to the nearest common parent',
      'Choose between context, Redux and Zustand for shared state',
    ],
    references: [
      { label: 'React: sharing state between components', url: `${REACT}learn/sharing-state-between-components` },
      { label: 'React: managing state', url: `${REACT}learn/managing-state` },
    ],
  },
  performance: {
    objectives: [
      'Skip re-renders with React.memo',
      'Keep props stable with useCallback and useMemo',
      'Measure before optimising',
    ],
    references: [
      { label: 'React: memo', url: `${REACT}reference/react/memo` },
      { label: 'React: Profiler', url: `${REACT}reference/react/Profiler` },
    ],
    seeAlso: [
      { label: 'React: useMemo and useCallback in detail', lessonId: react('usememo-usecallback-concepts') },
      { label: 'React: list keys', lessonId: react('lists-keys') },
    ],
  },
  'error-boundaries': {
    objectives: [
      'Show a fallback UI when rendering fails',
      'Explain why error boundaries are still class components',
      'Handle event-handler and async errors separately',
    ],
    references: [
      { label: 'React: catching rendering errors with an error boundary', url: `${REACT}reference/react/Component#catching-rendering-errors-with-an-error-boundary` },
    ],
  },
  testing: {
    objectives: [
      'Test components the way users use them with React Testing Library',
      'Find elements by role, label and text',
      'Simulate clicks and typing with userEvent',
    ],
    references: [
      { label: 'React Testing Library: introduction', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
      { label: 'Testing Library: which query should I use?', url: 'https://testing-library.com/docs/queries/about/#priority' },
    ],
  },
  deployment: {
    objectives: [
      'Build a production bundle',
      'Host a single-page app with a fallback to index.html',
      'Use build-time environment variables without exposing secrets',
    ],
    references: [
      { label: 'Vite: deploying a static site', url: 'https://vite.dev/guide/static-deploy' },
      { label: 'Vite: env variables and modes', url: 'https://vite.dev/guide/env-and-mode' },
    ],
  },
  'typescript-in-react': {
    objectives: [
      'Type component props with an interface',
      'Give useState a generic type when the initial value is not enough',
      'Catch missing or wrong props at compile time',
    ],
    references: [
      { label: 'React: using TypeScript', url: `${REACT}learn/typescript` },
    ],
    seeAlso: [{ label: 'JavaScript: introduction to TypeScript', lessonId: js('introduction-to-typescript') }],
  },
}
