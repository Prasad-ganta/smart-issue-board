import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  Timestamp,
  updateDoc,
  doc
} from "firebase/firestore";

function Dashboard() {
  const [title, setTitle] = useState("");
  const [issues, setIssues] = useState([]);

  const issueRef = collection(db, "issues");

  const loadIssues = async () => {
    const data = await getDocs(issueRef);
    setIssues(data.docs.map(d => ({ ...d.data(), id: d.id })));
  };

  const createIssue = async () => {
    if (!title) return alert("Enter title");

    await addDoc(issueRef, {
      title,
      priority: "Low",
      status: "Open",
      createdBy: auth.currentUser.email,
      createdAt: Timestamp.now()
    });

    setTitle("");
    loadIssues();
  };

  const updateStatus = async (id, oldStatus, newStatus) => {
    if (oldStatus === "Open" && newStatus === "Done") {
      alert("Move to In Progress first");
      return;
    }
    await updateDoc(doc(db, "issues", id), { status: newStatus });
    loadIssues();
  };

  useEffect(() => {
    loadIssues();
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Welcome {auth.currentUser?.email}</h3>
      <button onClick={() => signOut(auth)}>Logout</button>

      <h4>Create Issue</h4>
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={createIssue}>Add</button>

      <h4>Issues</h4>
      {issues.map(i => (
        <div key={i.id} style={{ border: "1px solid black", margin: 5 }}>
          <p>{i.title}</p>
          <p>Status: {i.status}</p>
          <button onClick={() => updateStatus(i.id, i.status, "In Progress")}>
            In Progress
          </button>
          <button onClick={() => updateStatus(i.id, i.status, "Done")}>
            Done
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
