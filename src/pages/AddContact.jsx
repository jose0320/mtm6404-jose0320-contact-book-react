import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../db";
import { useNavigate } from "react-router-dom";

export default function AddContact() {
  const navigate = useNavigate();
  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const docRef = await addDoc(collection(db, "contacts"), {
      firstName,
      lastName,
      email,
    });

    navigate(`/contact/${docRef.id}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Contact</h2>

      <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirst(e.target.value)}
      />

      <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLast(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Save</button>
    </form>
  );
}
