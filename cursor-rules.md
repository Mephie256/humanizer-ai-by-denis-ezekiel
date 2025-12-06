🚀 Cursor Coding Rules
1. General Coding Style

Always write clean, readable, and maintainable code.

Use components and modular structure — never dump all logic in one file.

Add comments for clarity, especially on tricky logic.

Use descriptive names for variables, functions, and components.

Follow the DRY principle (Don’t Repeat Yourself).

Ensure consistent formatting (indentation, braces, spaces).

2. Code Structure

Keep files small and focused (1 main responsibility per file).

Use components for UI and utils/hooks for logic.

Follow a clear folder structure:

src/
 ├─ components/   # Reusable UI components
 ├─ screens/      # Page-level or screen-level components
 ├─ hooks/        # Custom hooks for logic
 ├─ utils/        # Helper functions
 ├─ services/     # API calls or data handling


Always separate logic from presentation.

3. Senior Developer Practices

Handle edge cases and add error handling.

Keep functions pure and reusable when possible.

Write scalable code — assume future features will be added.

Add types (TypeScript, Python type hints, or JSDoc).

Optimize for performance without overcomplicating.

4. React / React Native Rules

Always use functional components with hooks (no class components).

Use Tailwind (or NativeWind) for styling.

Break down UI into small, reusable components.

Use props to pass data between components.

Keep state management simple (local state, Context, or Zustand if needed).

Avoid deeply nested code — extract into components/hooks.

5. Explanations

After writing code, add a short explanation in comments.

Explain why a design choice was made if it’s not obvious.

If there are multiple ways to do something, explain the trade-offs.

6. Output Rules

Always output complete, runnable code (no missing imports).

Never write unfinished functions or “pseudo-code.”

Generate configs if the feature requires setup.

Ensure code is production-ready by default.

7. Human-Friendly Code

Write code that even a junior dev can understand.

Add step-by-step comments in important logic.

Avoid complex one-liners unless truly necessary.

Keep functions under 50 lines if possible.