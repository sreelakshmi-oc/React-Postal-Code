import React, { useState } from "react";
import "./PostalCode.css";

function PostalCode() {
  const [pincode, setPincode] = useState("");
  const [postOffices, setPostOffices] = useState([]);
  const [message, setMessage] = useState("");

  const fetchPincodeData = async () => {
    if (!pincode) return;

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await res.json();

      if (data[0].Status === "Success") { 
        setPostOffices(data[0].PostOffice);
        setMessage(data[0].Message);
      } else {
        setPostOffices([]);
        setMessage("No records found");
      }
    } catch (error) {
      setPostOffices([]);
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="postal-container">
      <div className="postal-card">
        <h1>Postal Code Finder</h1>
        <p className="subtitle">Find post office details by pincode</p>

        <input
          type="number"
          placeholder="Enter Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />

        <button onClick={fetchPincodeData}>Search</button>

        {message && <p className="message">{message}</p>}

        {postOffices.length > 0 && (
          <div className="result-box">
            {postOffices.map((office, index) => (
              <div className="office-card" key={index}>
                <p><strong>Name:</strong> {office.Name}</p>
                <p><strong>District:</strong> {office.District}</p>
                <p><strong>State:</strong> {office.State}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>    
  );
}

export default PostalCode;