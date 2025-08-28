/*
   JavaScript Mastery Assignment — script.js
   */

/* 
   PART 1: BASICS
   
    */

// Helper to get an element by id.
const $ = (id) => document.getElementById(id);

// Show a greeting using inputs and an if/else to branch on age.
function handleGreeting() {
  // Variables + data types
  const name = $('nameInput').value.trim();   // string
  const ageValue = $('ageInput').value;       // string from input
  const age = Number(ageValue);               // number (NaN if invalid)

  // Basic validation with conditionals
  if (!name) {
    $('greeting').textContent = 'Please enter your name.';
    return;
  }
  if (Number.isNaN(age) || age < 0) {
    $('greeting').textContent = 'Please enter a valid age (0 or more).';
    return;
  }

  // Operators + conditionals
  const isAdult = age >= 18; // boolean
  const message = isAdult
    ? `Hi, ${name}! You are an adult.`
    : `Hi, ${name}! You are a minor.`;

  // Output to the page AND console
  $('greeting').textContent = message;
  console.log('[Part 1] Greeting:', { name, age, isAdult });
}

/* ------------------------
   PART 2: FUNCTIONS
   Reusable logic blocks (DRY)
   ------------------------ */

// A pure function: given (price, qty) -> returns total with tax.
function calculateTotal(price, qty, taxRate = 0.16) {
  // Guard against invalid inputs
  if (price < 0 || qty < 0) return NaN;
  const subtotal = price * qty;
  const tax = subtotal * taxRate;
  return subtotal + tax;
}

// Another pure function: Title Case formatter.
function formatTitleCase(str) {
  return str
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

// UI handlers that use the functions above.
function handleTotal() {
  const price = Number($('priceInput').value);
  const qty = Number($('qtyInput').value);

  if (Number.isNaN(price) || Number.isNaN(qty)) {
    $('cartTotal').textContent = 'Enter valid numbers for price and quantity.';
    return;
  }

  const total = calculateTotal(price, qty);
  $('cartTotal').textContent = Number.isNaN(total)
    ? 'Inputs must be non‑negative.'
    : `Total (incl. tax): ${total.toFixed(2)}`;

  console.log('[Part 2] calculateTotal:', { price, qty, total });
}

function handleFormatTitle() {
  const raw = $('titleInput').value;
  if (!raw.trim()) {
    $('formattedTitle').textContent = 'Type a title to format.';
    return;
  }
  const formatted = formatTitleCase(raw);
  $('formattedTitle').textContent = formatted;
  console.log('[Part 2] formatTitleCase:', { raw, formatted });
}

/* ------------------------
   PART 3: LOOPS
   for / while / forEach examples
   ------------------------ */

// FOR loop — render tasks as <li> elements.
function handleTasks() {
  const input = $('tasksInput').value;
  const tasks = input.split(',').map(s => s.trim()).filter(Boolean);

  $('taskList').innerHTML = ''; // clear previous
  // Use a classic for loop so we can demonstrate break/continue if needed.
  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement('li');
    li.textContent = `• ${tasks[i]}`;
    $('taskList').appendChild(li);

    // Example use of 'break' (commented for learning):
    // if (i === 4) break; // would stop after 5 tasks
  }
  console.log('[Part 3] Rendered tasks:', tasks);
}

// WHILE loop — build a countdown string from N to 0.
// (We build the string first, then update the DOM once.)
function handleCountdown() {
  let n = Number($('countdownInput').value);
  if (Number.isNaN(n) || n < 0) {
    $('countdownOutput').textContent = 'Enter a number >= 0.';
    return;
  }

  let out = '';
  while (n >= 0) {
    out += n + (n > 0 ? ' ➜ ' : '');
    n--;
  }
  $('countdownOutput').textContent = out || '0';
  console.log('[Part 3] Countdown:', out);
}

// forEach — compute squares and render them.
function handleSquares() {
  const raw = $('numbersInput').value.trim();
  const nums = raw.split(',')
    .map(s => Number(s.trim()))
    .filter(v => !Number.isNaN(v));

  $('squaresList').innerHTML = ''; // clear previous
  const squares = [];
  nums.forEach((n) => {
    const s = n * n;
    squares.push(s);

    const li = document.createElement('li');
    li.textContent = `${n}² = ${s}`;
    $('squaresList').appendChild(li);
  });

  console.log('[Part 3] Squares:', { nums, squares });
}

/* ------------------------
   PART 4: DOM MANIPULATION
   Select elements, listen for events, update text, toggle classes, create elements
   ------------------------ */

// Toggle a light/dark theme by flipping a class on <body>.
function toggleTheme() {
  document.body.classList.toggle('dark');
}

// Toggle details panel visibility.
function toggleDetails() {
  $('details').classList.toggle('hidden');
}

// Create a new "note" card dynamically.
function createNote() {
  const text = $('noteInput').value.trim();
  if (!text) return;

  const note = document.createElement('div');
  note.className = 'note';

  const span = document.createElement('span');
  span.className = 'text';
  span.textContent = text;

  note.appendChild(span);
  $('notes').appendChild(note);

  $('noteInput').value = '';
  $('noteInput').focus();
}

// Reset the whole page’s dynamic outputs.
function resetPage() {
  // Clear outputs
  $('greeting').textContent = 'Greeting will appear here.';
  $('cartTotal').textContent = 'Total will appear here.';
  $('formattedTitle').textContent = 'Formatted title will appear here.';
  $('taskList').innerHTML = '';
  $('countdownOutput').textContent = 'Countdown will appear here.';
  $('squaresList').innerHTML = '';
  $('notes').innerHTML = '';

  // Clear inputs
  ['nameInput','ageInput','priceInput','qtyInput','titleInput','tasksInput','countdownInput','numbersInput','noteInput']
    .forEach(id => { const el = $(id); if (el) el.value = ''; });

  // Ensure panels visible and dark mode off
  $('details').classList.remove('hidden');
  document.body.classList.remove('dark');
}

/* ------------------------
   WIRE UP EVENT LISTENERS once DOM is ready
   ------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  $('btnGreet').addEventListener('click', handleGreeting);
  $('btnTotal').addEventListener('click', handleTotal);
  $('btnFormat').addEventListener('click', handleFormatTitle);

  $('btnTasks').addEventListener('click', handleTasks);
  $('btnCountdown').addEventListener('click', handleCountdown);
  $('btnSquares').addEventListener('click', handleSquares);

  $('btnToggleTheme').addEventListener('click', toggleTheme);
  $('btnToggleDetails').addEventListener('click', toggleDetails);
  $('btnCreateNote').addEventListener('click', createNote);

  $('btnReset').addEventListener('click', resetPage);

  console.log('✅ Ready. Explore Parts 1–4 and watch the DOM update as you interact!');
});
