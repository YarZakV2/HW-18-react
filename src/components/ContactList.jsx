import { useContacts } from "./ContactsContext";

export default function ContactList() {
  const {
    visibleContacts,
    deleteContact,
  } = useContacts();

  return (
    <ul>
      {visibleContacts.map(contact => (
        <li key={contact.id}>
          {contact.name}: {contact.number}

          <button
            onClick={() =>
              deleteContact(contact.id)
            }
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}