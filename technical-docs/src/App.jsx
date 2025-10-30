import './App.css'
import { Sidebar } from "./components/Slidebar";
import { DocContent } from "./components/DocContent";

function App() {
  return (
    <div className="layout">
      <Sidebar />
      <DocContent />
    </div>
  );
}
export default App;