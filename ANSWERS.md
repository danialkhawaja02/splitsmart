# ANSWERS.md

## 1. How to run
To run this project on a fresh machine:

### Prerequisites
- Make sure you have **Node.js** (version 18 or higher) and **npm** installed.

### Execution Steps
1. Clone the repository and navigate into the project directory:
   ```bash
   git clone <repository-url>
   cd "Tip Calculator"
   ```
2. Run the single quick-start command to install dependencies and boot the development server:
   ```bash
   npm install && npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

*Live Demo URL:* [https://splitsmart-ruby.vercel.app/](https://splitsmart-ruby.vercel.app/)

---

## 2. Stack & design choices
### Stack Choice
- **React 19 & Vite 8:**
- **Tailwind CSS:**
   I chose React because I had already completed beginner-level courses in it and had an understanding of how to design and structure applications using React components. Since I also work as a Frontend Designer, I have strong command over Tailwind CSS, which helped me build the UI quickly while keeping the design responsive, clean and maintainable.

### Visual & Interaction Decisions
1. **Split-Screen Desktop Layout (`md:flex-row` in [App.jsx](file:///c:/Users/PMLS/Desktop/Dev%20Weekends/Tip%20Calculator/src/App.jsx#L11)):** I chose a horizontal two-column layout on desktop (inputs on the left, high-contrast results panel on the right) contained in a centered card (`w-2/3 max-w-[1000px]`). This layout reduces visual scanning distance—the user sees the result update in real-time immediately adjacent to their input, preventing eye strain.
2. **Tip Selector Grid (`grid grid-cols-2 md:grid-cols-3` in [TipSelector.jsx](file:///c:/Users/PMLS/Desktop/Dev%20Weekends/Tip%20Calculator/src/components/TipSelector.jsx#L8)):** Instead of a dropdown select menu which requires two clicks to interact with, I used a structured grid of preset buttons alongside a custom input field. This allows users to select common tip values (10%, 15%, 20%, 25%, 50%) in a single tap, while keeping a "Custom" field within the same layout flow.

---

## 3. Responsive & accessibility
### Responsiveness (360px vs. 1440px)
- **360px Mobile Phone:** The layout stacks vertically (`flex-col`). The results panel slides below the inputs and the tip selection grid reflows into a 2-column layout to prevent narrow elements and text clipping, making all interactive areas touch-friendly.
- **1440px Desktop:** The layout spans horizontally (`md:flex-row`) inside a centered container limited to `max-w-[1000px]` with ample padding, preserving layout proportions and avoiding giant, stretched input boxes.

### Accessibility Handled
- **Mobile Numeric Keypads:** I used native `<input type="number">` fields for the bill and people count inputs. This forces mobile devices to launch a user-friendly numeric keypad rather than a full keyboard, streamlining the data entry experience.

### Accessibility Skipped (and why)
- **Interactive Element Semantics for Presets:** The preset tip percentages in [TipSelector.jsx](file:///c:/Users/PMLS/Desktop/Dev%20Weekends/Tip%20Calculator/src/components/TipSelector.jsx) are structured as styled static `div` elements with hover cursors rather than native `<button>` elements or `<input type="radio">` buttons. This currently breaks keyboard tab navigation. It was skipped during the initial UI layout block to build the visual container grid quickly.

---

## 4. AI usage
### Where AI was used
I used AI tools in a few specific areas during the project. For design inspiration and UI ideas, I used Stitch by Google to explore layouts and interaction patterns for the tip calculator interface. For documentation-related tasks such as writing the README.md and ANSWERS.md files in a more professional and properly structured format, I used Claude.

Apart from that, I also used AI occasionally to better understand certain logic implementations while building the React application, especially around live calculations and validation handling. However, the actual implementation and coding were done completely by me. I mainly used AI as a source of guidance or hints to understand approaches more clearly rather than generating the final solution directly.

---

## 5. Honest gap
### What isn't polished enough
1. **Preset Button Keyboard Accessibility:** Currently, the tip preset buttons in [TipSelector.jsx](file:///c:/Users/PMLS/Desktop/Dev%20Weekends/splitsmart/src/components/TipSelector.jsx#L15) are built using `div` elements rather than native `<button>` elements. As a result, users navigating via keyboard (tab key) cannot focus on or select these presets, which is a major accessibility gap.
2. **Aggressive Real-Time Validation UX:** The validation errors (e.g., "Must be greater than 0") display instantly as the user types. This means that if a user deletes a value to retype it, they are immediately greeted with a red error border and error text, which can feel jarring and visually disruptive during active typing.

### How I would fix it with another day
- **Refactoring Presets to Semantic Buttons:** I would convert the preset `div`s into `<button type="button">` elements. I would also add appropriate ARIA attributes (such as `aria-pressed={isActive}` to indicate selection state) and customize the `:focus-visible` outline styles so keyboard users get a clear, high-contrast focus indicator.
- **Improving Validation Lifecycle (Debounce / On Blur):** I would change the validation behavior to only check for errors `onBlur` (when the input field loses focus) or use a debounced validation hook that waits for 500ms of inactivity before showing an error. Additionally, I would add smooth CSS transition animations so that error text slides down smoothly rather than popping in abruptly and shifting the surrounding layout.

