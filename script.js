// ── QATerm Class ──────────────────────────────────────────────────────────────
// Represents a single question-answer pair.
// Responsibilities:
//   - Store question and answer text
//   - Track open/closed state
//   - Render its own HTML into the DOM
//   - Toggle answer visibility and update the visual cue

class QATerm {
  /**
   * @param {string} question - The question text to display
   * @param {string} answer   - The answer text to reveal on click
   */
  constructor(question, answer) {
    this.question = question;
    this.answer   = answer;
    this.isOpen   = false;   // answers are hidden by default

    // DOM references (populated in render())
    this.element   = null;
    this.cueEl     = null;
    this.wrapperEl = null;
  }

  // ── Toggle answer visibility ───────────────────────────────────────────────
  // Flips the open/closed state and syncs the DOM accordingly.
  toggle() {
    this.isOpen = !this.isOpen;
    this.updateVisualCue();
    this.updateVisibility();
  }

  // ── Update visual cue ('+' ↔ '×') ─────────────────────────────────────────
  // Reflects the current open/closed state in the cue icon.
  updateVisualCue() {
    if (!this.cueEl) return;
    this.cueEl.textContent = this.isOpen ? '×' : '+';
  }

  // ── Update visibility ──────────────────────────────────────────────────────
  // Adds/removes the 'open' class on the item element.
  // CSS transitions handle the smooth expand/collapse animation.
  updateVisibility() {
    if (!this.element) return;

    if (this.isOpen) {
      this.element.classList.add('open');
    } else {
      this.element.classList.remove('open');
    }
  }

  // ── Render HTML ────────────────────────────────────────────────────────────
  // Builds the full DOM structure for this Q&A pair, attaches the event
  // listener, and returns the root element to be appended to the page.
  render() {
    // Outer wrapper
    const item = document.createElement('div');
    item.className = 'qa-item';

    // ── Question row ────────────────────────────────────────────────────────
    const questionRow = document.createElement('div');
    questionRow.className = 'qa-question';
    questionRow.setAttribute('role', 'button');       // accessibility
    questionRow.setAttribute('tabindex', '0');        // keyboard focusable
    questionRow.setAttribute('aria-expanded', 'false');

    // Question text
    const questionText = document.createElement('span');
    questionText.className = 'qa-question-text';
    questionText.textContent = this.question;

    // Visual cue icon
    const cue = document.createElement('span');
    cue.className = 'qa-cue';
    cue.textContent = '+';                           // default cue is '+'
    cue.setAttribute('aria-hidden', 'true');
    this.cueEl = cue;                                // store reference

    questionRow.appendChild(questionText);
    questionRow.appendChild(cue);

    // ── Answer section (hidden by default via CSS) ──────────────────────────
    const answerWrapper = document.createElement('div');
    answerWrapper.className = 'qa-answer-wrapper';
    this.wrapperEl = answerWrapper;                  // store reference

    const answerText = document.createElement('p');
    answerText.className = 'qa-answer';
    answerText.textContent = this.answer;

    answerWrapper.appendChild(answerText);

    // ── Assemble item ────────────────────────────────────────────────────────
    item.appendChild(questionRow);
    item.appendChild(answerWrapper);
    this.element = item;                             // store reference

    // ── Event listener: click to toggle ─────────────────────────────────────
    const handleToggle = () => {
      this.toggle();
      // Keep aria-expanded in sync for accessibility
      questionRow.setAttribute('aria-expanded', String(this.isOpen));
    };

    questionRow.addEventListener('click', handleToggle);

    // Also support keyboard activation (Enter / Space)
    questionRow.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleToggle();
      }
    });

    return item;
  }
}


// ── Q&A Data & Instance Array ─────────────────────────────────────────────────
// An array of QATerm instances — each holding one question-answer pair.

const qaTerms = [
  new QATerm(
    'What is Object-Oriented Programming (OOP)?',
    'OOP is a programming paradigm based on objects — self-contained units that bundle data (properties) and behaviour (methods). Core principles include encapsulation, inheritance, polymorphism, and abstraction. JavaScript supports OOP via classes and prototypes.'
  ),
  new QATerm(
    'How does event delegation improve performance?',
    'Instead of attaching individual listeners to every element, event delegation attaches a single listener to a parent. It exploits event bubbling: child events bubble up to the parent, which inspects the target and reacts. This reduces memory usage and simplifies dynamic-content handling.'
  ),
  new QATerm(
    'What is the difference between == and === in JavaScript?',
    'The == operator performs type coercion before comparing, which can cause unexpected results (e.g., 0 == false is true). The === operator checks both value and type without coercion. Best practice is to always use === for predictable comparisons.'
  ),
  new QATerm(
    'Why use CSS transitions instead of JavaScript animations?',
    'CSS transitions are hardware-accelerated and run on the compositor thread, keeping animations smooth even when the JS thread is busy. They are simpler to write for common effects. JavaScript animations offer more control but carry higher CPU cost and complexity.'
  ),
  new QATerm(
    "What does the 'this' keyword refer to inside a class method?",
    "Inside a class method, 'this' refers to the instance of the class that invoked the method. It allows methods to read and modify instance properties. Arrow functions inherit 'this' lexically from the surrounding scope, which matters when writing callbacks inside class methods."
  ),
];


// ── Render All Items into the DOM ─────────────────────────────────────────────
// Iterate over the qaTerms array and append each rendered element to the page.

const container = document.getElementById('qa-container');

qaTerms.forEach((term) => {
  const element = term.render();   // build DOM node
  container.appendChild(element); // inject into page
});
