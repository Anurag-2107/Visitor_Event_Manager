import { useRef, useEffect, useState } from "react";
import InputBar from "../Components/InputBar";
import styles from "../styles/VisitorPage.module.css";
import { useEventContext } from "../Context/EventContext";
import { Link } from "react-router-dom";
import { IoPersonOutline } from "react-icons/io5";

export default function VisitorPage() {
  const [name, setName] = useState("");
  const [visitors, setVisitors] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const inputRef = useRef(null);
  const { eventInfo } = useEventContext();

  useEffect(() => {inputRef.current?.focus();}, []);
  const handleCheckIn = () => {
    if (!name.trim()) return;
    setVisitors([...visitors, name]);
    setCurrentUser(name);
    setName("");
  };

  return (
    <div className={styles.container}>
      <h2><IoPersonOutline />Visitor Check-In</h2>
      <label>Enter your name:</label>
      <div className={styles.row}>
        <InputBar value={name} onChange={(e) => setName(e.target.value)} inputRef={inputRef} />
        <button onClick={handleCheckIn} style={{ display: "inline-block", backgroundColor: "#8b0000", color: "white", borderRadius: "6px",}}>
  Check In
</button>

      </div>

      {currentUser && <p className={styles.welcome}>Welcome, {currentUser}!</p>}

      {visitors.length > 0 && (
        <>
          <h4>Visitor List : </h4>
          <ul>
            {visitors.map((v, a) => (
              <li key={a}>{v}</li>
            ))}
          </ul>
        </>
      )}

      {eventInfo.eventName && (
        <div className={styles.eventInfo}>
          <h5>Current Event</h5>
          <p>Event : {eventInfo.eventName}</p>
          <p>Organizer : {eventInfo.organizerName}</p>
        </div>
      )}
      <button style={{backgroundColor: "green",color: "white",borderRadius: "6px",fontSize: "15px",marginTop: "10px"}}>
        <Link to="/event"style={{ color: "white",textDecoration: "none"}}>
          Manage Events
        </Link>
      </button>

    </div>
  );
}
