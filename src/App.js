import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import ContactDetail from "./components/ContactDetail";

function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (contact) => {
    setContacts([...contacts, { ...contact, id: Date.now() }]);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <h1>Contact Manager</h1>

        <nav>
          <Link to="/">Contact List</Link>
          <Link to="/add">Add Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<ContactList contacts={contacts} />} />
          <Route path="/add" element={<ContactForm addContact={addContact} />} />
          <Route
            path="/contact/:id"
            element={<ContactDetail contacts={contacts} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
