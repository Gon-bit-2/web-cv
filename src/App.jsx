import React from "react";
import { CVProvider } from "./context/CVContext";
import Header from "./components/Header";
import Editor from "./components/Editor";
import Preview from "./components/Preview";

function App() {
  return (
    <CVProvider>
      <div className="container">
        <Header />
        <main className="main-content">
          <div style={{ flex: 1, minWidth: "400px" }}>
            <Editor />
          </div>
          <div style={{ flex: 1, minWidth: "400px" }}>
            <Preview />
          </div>
        </main>
      </div>
    </CVProvider>
  );
}

export default App;
