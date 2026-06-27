import { useState, useRef } from "react";
import { useContacts } from "./ContactsContext";

export default function ContactForm() {
  const { addContact } =
    useContacts();

  const [name, setName] =
    useState("");

  const [number, setNumber] =
    useState("");

  const nameInputRef =
    useRef(null);

  const handleSubmit = e => {
    e.preventDefault();

    const success =
      addContact({
        name,
        number,
      });

    if (success !== false) {
      setName("");
      setNumber("");

      nameInputRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Name</label>

      <input
        ref={nameInputRef}
        type="text"
        name="name"
        value={name}
        onChange={e =>
          setName(
            e.target.value
          )
        }
        pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
        required
      />

      <label>Number</label>

      <input
        type="tel"
        name="number"
        value={number}
        onChange={e =>
          setNumber(
            e.target.value
          )
        }
        pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
        required
      />

      <button type="submit">
        Add contact
      </button>
    </form>
  );
}