import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../db";
import { Link } from "react-router-dom";

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadContacts = async () => {
      const snapshot = await getDocs(collection(db, "contacts"));
      const list = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => a.lastName.localeCompare(b.lastName));

      setContacts(list);
    };

    loadContacts();
  }, []);

  const filtered = contacts.filter((c) =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Contacts</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map((c) => (
          <li key={c.id}>
            <Link to={`/contact/${c.id}`}>
              {c.firstName} {c.lastName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
