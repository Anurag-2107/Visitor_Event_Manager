import { useRef, useEffect, useState } from "react";
import InputBar from "../Components/InputBar";
import styles from "../styles/EventPage.module.css";
import { useEventContext } from "../Context/EventContext";
import { Link } from "react-router-dom";

export default function EventPage() {
  const { eventInfo, setEventInfo } = useEventContext();
  const [eventName, setEventName] = useState("");
  const [organizer, setOrganizer] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSave = () => {
    if (!eventName || !organizer) return;
    setEventInfo({ eventName, organizerName: organizer });
    setEventName("");
    setOrganizer("");
  };

  return (
    <div className={styles.container}>
      <h2>Add Event Info</h2>
      <label>Event Name:</label><br/><br/>
      <InputBar value={eventName} onChange={(e) => setEventName(e.target.value)} inputRef={inputRef} />
<br/><br/>
      <label>Organizer Name:</label><br/><br/>
      <InputBar value={organizer} onChange={(e) => setOrganizer(e.target.value)} />

      <button style={{backgroundColor: "green",color: "white",borderRadius: "6px",fontSize: "15px",marginTop: "10px"}} onClick={handleSave}>Save Event Info</button>

      {eventInfo.eventName && (
        <div className={styles.eventDetails}>
          <h4>Current Event:</h4>
          <p>Event : {eventInfo.eventName}</p>
          <p>Organizer : {eventInfo.organizerName}</p>
        </div>
      )}
         <button style={{backgroundColor: "red",color: "white",borderRadius: "6px",fontSize: "15px",marginTop: "10px"}}>
        <Link to="/"style={{ color: "white",textDecoration: "none"}}>
          Back To Check in
        </Link>
      </button>
    </div>
  );
}
