import React from "react";

const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

function CodeView():React.JSX.Element {
    // TODO: Replace with real data from backend
    const files = ["src", "components", "pages", "App.jsx", "index.css", "public", "package.json"];
    return (
        <section>
            <div className="grid grid-cols-[180px_1fr] gap-4 h-[calc(100%-70px)] min-h-140">
                <aside className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-5">Explorer</h2>
                    {files.map((file) => <button key={file} type="button" className="block h-9 text-sm text-text-secondary">{file}</button>)}
                </aside>
                <div className="grid grid-rows-[1fr_180px] gap-4">
                    <div className={`${panel} p-5 overflow-hidden`}>
                        <h2 className="font-heading font-bold mb-4">App.jsx / Editor</h2>
                        <div className="font-mono text-xs leading-7 text-text-muted">
                            {Array.from({ length: 15 }, (_, index) => <div key={index}>{String(index + 1).padStart(2, "0")} &nbsp; // code line / function content</div>)}
                        </div>
                    </div>
                    <div className={`${panel} p-5`}>
                        <h2 className="font-heading font-bold mb-5">Terminal</h2>
                        <p className="font-mono text-sm">$ npm run dev</p>
                        <p className="mt-5 text-xs text-success">Server running · localhost:5173</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CodeView