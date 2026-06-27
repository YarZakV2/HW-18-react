import { useContacts } from "./ContactsContext";

export default function Filter() {
  const { filter, setFilter } =
    useContacts();

  return (
    <input
      type="text"
      placeholder="Find contacts"
      value={filter}
      onChange={e =>
        setFilter(e.target.value)
      }
    />
  );
}