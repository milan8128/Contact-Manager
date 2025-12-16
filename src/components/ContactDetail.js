import React from "react";
import { useParams, Link } from "react-router-dom";

function ContactDetail({ contacts }) {
  const { id } = useParams();
  const contact = contacts.find((c) => c.id === Number(id));

  if (!contact) {
    return <p>Contact not found</p>;
  }

  return (
    <div>
      <h2>Contact Details</h2>
      <p><strong>Name:</strong> {contact.name}</p>
      <p><strong>Phone:</strong> {contact.phone}</p>

      <Link to="/">Back to List</Link>
    </div>
  );
}

export default ContactDetail;
