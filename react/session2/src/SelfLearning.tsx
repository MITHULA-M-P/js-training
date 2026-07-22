import type { ReactNode } from "react";

// React.FC automatically includes children and types the component.

// PropsWithChildren is a shortcut instead of writing children: ReactNode.

// key is used internally by React for reconciliation.
// It cannot be accessed using props.key.

// Named slots allow different content like header/footer,
// while children is used for the main content.

// ReactNode accepts almost everything React can render.
// ReactElement accepts only JSX elements.
// JSX.Element is similar but does not allow null.

interface PageLayoutProps{
    header:ReactNode;
    children:ReactNode;
    footer:ReactNode;
}

function PageLayout({header,children,footer}:PageLayoutProps){
    return(
        <div>
            <header>{header}</header>
            <main>{children}</main>
            <footer>{footer}</footer>
        </div>
    )
}

export default function SelfLearning(){
    return(
        <PageLayout
            header={<h1>Intern Dashboard</h1>}
            footer={<p>©2026 Aarvihsolutions</p>}
        >
            <p>Main Content</p>
            <p>React Session 2</p>
        </PageLayout>
    )
}