import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Contactus() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = () => {
    axios.get('http://localhost:8000/contact/findcontact')
      .then((res) => {
        setMessages(res.data.data);  // ✅ fix: get array from { data: [...] }
      })
      .catch((err) => {
        console.error('Error fetching messages:', err);
      });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      axios.delete(`http://localhost:8000/contact/findcontact/${id}`) // ✅ fixed route
        .then(() => {
          setMessages(messages.filter((msg) => msg._id !== id));
        })
        .catch((err) => {
          console.error('Error deleting message:', err);
        });
    }
  };

  return (
    <div className="contact-dashboard">
      <h2>Contact Messages</h2>
      <table className="message-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {messages.length > 0 ? (
            messages.map((msg, index) => (
              <tr key={msg._id}>
                <td>{index + 1}</td>
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td>{msg.message}</td>
                <td>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No messages found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Contactus;
