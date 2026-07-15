import { useEffect, useState } from "react";
import type { ReactNode, ReactElement } from "react";

/*
1. React.StrictMode
- Runs components and effects twice in development only.
- Helps detect unexpected side effects.
- Does NOT affect production builds.

2. useLayoutEffect
- Runs before the browser paints.
- useEffect runs after painting.
- Use useLayoutEffect for DOM measurements or layout changes.

3. Updating state inside useEffect without a dependency array
- The effect runs after every render.
- Updating state causes another render.
- This creates an infinite render loop.

4. useReducer
- Better for complex state with many related updates.
- useState is simpler for small independent state values.
*/

interface PageLayoutProps {
  header: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}

function PageLayout({
  header,
  children,
  footer,
}: PageLayoutProps) {
  return (
    <div style={{ border: "1px solid gray", margin: "20px 0" }}>
      <header
        style={{
          background: "#f0f0f0",
          padding: "12px",
        }}
      >
        {header}
      </header>

      <main style={{ padding: "16px" }}>
        {children}
      </main>

      <footer
        style={{
          background: "#f0f0f0",
          padding: "12px",
        }}
      >
        {footer}
      </footer>
    </div>
  );
}

/*
children is passed between opening and closing tags.

Named props (header/footer) are passed explicitly.

Named slots are useful when a component needs
multiple content areas instead of just one.
*/

interface WrapperProps {
  content: ReactNode;
}

function Wrapper({ content }: WrapperProps) {
  return <div>{content}</div>;
}

interface IconButtonProps {
  icon: ReactElement;
  label: string;
}

function IconButton({
  icon,
  label,
}: IconButtonProps) {
  return (
    <button>
      {icon} {label}
    </button>
  );
}

interface TooltipProps {
  trigger: ReactElement;
  tip: string;
}

function Tooltip({
  trigger,
  tip,
}: TooltipProps) {
  return <span title={tip}>{trigger}</span>;
}

/*
ReactNode
- Accepts anything React can render.
- Best for children.

ReactElement
- Requires a JSX element.
- Rejects plain strings/numbers.

JSX.Element
- Similar to ReactElement.
- Also rejects null and undefined.
*/

function LiveTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup prevents memory leaks by clearing the timer.
    return () => clearInterval(timer);
  }, []);

  return <p>Live Timer: {seconds}s</p>;
}

function SelfLearning() {
  return (
    <div className="card">
      <h2>Self Learning</h2>

      <PageLayout
        header={<h1>Intern Dashboard</h1>}
        footer={<p>© 2026 Aarvihsolutions</p>}
      >
        <p>Main content goes here.</p>
        <p>Children can contain any JSX.</p>
      </PageLayout>

      <Wrapper content={<strong>ReactNode Example</strong>} />

      <br />

      <IconButton
        icon={<span>⭐</span>}
        label="Favourite"
      />

      <br />
      <br />

      <Tooltip
        trigger={<button>Hover Me</button>}
        tip="Tooltip Example"
      />

      <br />
      <br />

      <LiveTimer />
    </div>
  );
}

export default SelfLearning;