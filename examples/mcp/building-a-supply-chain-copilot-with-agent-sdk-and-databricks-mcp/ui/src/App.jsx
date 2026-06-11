import ChatUI from "./components/ChatUI";
import "./App.css";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <>
      <ChatUI />
      <Analytics />
    </>
  );
}

export default App;
