import React from "react";
import { Link } from "react-router-dom";

function ContactList({ contacts }) {
  return (
    <div>
      <h2>Contact List</h2>

      {contacts.length === 0 && <p>No contacts available</p>}

      {contacts.map((contact) => (
        <div key={contact.id} className="card">
          <h3>{contact.name}</h3>
          <p>{contact.phone}</p>
          <Link to={`/contact/${contact.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ContactList;
