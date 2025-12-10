import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ContactDetails from "./pages/ContactDetails";
import AddContact from "./pages/AddContact";
import EditContact from "./pages/EditContact";

function App() {
  return (
    <div className="container">
      <nav>
        <Link to="/">Contact Book</Link>
        <Link to="/add">+ Add Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact/:id" element={<ContactDetails />} />
        <Route path="/add" element={<AddContact />} />
        <Route path="/edit/:id" element={<EditContact />} />
      </Routes>
    </div>
  );
}

export default App;
