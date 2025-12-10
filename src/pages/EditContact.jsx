import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../db";
import { useParams, useNavigate } from "react-router-dom";

export default function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const load = async () => {
      const snap = await getDoc(doc(db, "contacts", id));
      if (snap.exists()) {
        const data = snap.data();
        setFirst(data.firstName);
        setLast(data.lastName);
        setEmail(data.email);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateDoc(doc(db, "contacts", id), {
      firstName,
      lastName,
      email,
    });

    navigate(`/contact/${id}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Contact</h2>

      <input value={firstName} onChange={(e) => setFirst(e.target.value)} />
      <input value={lastName} onChange={(e) => setLast(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <button type="submit">Update</button>
    </form>
  );
}
