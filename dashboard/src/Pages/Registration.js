// // import React, { useState } from "react";
// import React, { useState } from "react";
// import {
//   Button,
//   Form,
//   Modal,
//   Row,
//   Col,
//   Spinner,
//   Container,
// } from "react-bootstrap";

// export const Registration = () => {
//   const [formData, setFormData] = useState({
//     studentName: "",
//     fatherName: "",
//     motherName: "",
//     email: "",
//     password: "",
//     contact: "",
//     department: "",
//     agree: false,
//   });

//   const [showModal, setShowModal] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);

//     try {
//    const response = await fetch("http://localhost:8000/registration/findall", {
//   method: "GET",

//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           fullName: formData.studentName,
//           email: formData.email,
//           phone: formData.contact,
//           department: formData.department,
//         }),
//       });

//       const result = await response.json();

//       if (response.ok) {
//         alert("Registration successful!");
//         setShowModal(false);
//         setFormData({
//           studentName: "",
//           fatherName: "",
//           motherName: "",
//           email: "",
//           password: "",
//           contact: "",
//           department: "",
//           agree: false,
//         });
//       } else {
//         alert("Error: " + (result.error || "Submit failed"));
//       }
//     } catch (error) {
//       alert("Network error: " + error.message);
//     }

//     setSubmitting(false);
//   };

//   return (
//     <Container className="my-5 text-center">
//       <h2>Welcome to Student Registration</h2>
//       <Button variant="primary" onClick={() => setShowModal(true)}>
//         Open Registration Form
//       </Button>

//       <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>Student Registration</Modal.Title>
//         </Modal.Header>
//         <Form onSubmit={handleSubmit}>
//           <Modal.Body>
//             <Row>
//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="studentName">
//                   <Form.Label>Student Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="studentName"
//                     value={formData.studentName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="fatherName">
//                   <Form.Label>Father's Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="fatherName"
//                     value={formData.fatherName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="motherName">
//                   <Form.Label>Mother's Name</Form.Label>
//                   <Form.Control
//                     type="text"
//                     name="motherName"
//                     value={formData.motherName}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="email">
//                   <Form.Label>Email Address</Form.Label>
//                   <Form.Control
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="password">
//                   <Form.Label>Password</Form.Label>
//                   <Form.Control
//                     type="password"
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="contact">
//                   <Form.Label>Contact No.</Form.Label>
//                   <Form.Control
//                     type="tel"
//                     name="contact"
//                     value={formData.contact}
//                     onChange={handleChange}
//                     pattern="[0-9]{10}"
//                     required
//                   />
//                 </Form.Group>
//               </Col>

//               <Col md={6}>
//                 <Form.Group className="mb-3" controlId="department">
//                   <Form.Label>Department</Form.Label>
//                   <Form.Select
//                     name="department"
//                     value={formData.department}
//                     onChange={handleChange}
//                     required
//                   >
//                     <option value="">Select Department</option>
//                     <option value="CSE">CSE</option>
//                     <option value="AI">AI</option>
//                     <option value="CIVIL">CIVIL</option>
//                     <option value="MECH">MECH</option>
//                   </Form.Select>
//                 </Form.Group>
//               </Col>

//               <Col md={12}>
//                 <Form.Group controlId="agree" className="mb-3">
//                   <Form.Check
//                     type="checkbox"
//                     name="agree"
//                     label="I agree to the terms and conditions"
//                     checked={formData.agree}
//                     onChange={handleChange}
//                     required
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button
//               variant="secondary"
//               onClick={() => setShowModal(false)}
//               disabled={submitting}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" variant="primary" disabled={submitting}>
//               {submitting ? (
//                 <>
//                   <Spinner
//                     animation="border"
//                     size="sm"
//                     role="status"
//                     className="me-2"
//                   />
//                   Submitting...
//                 </>
//               ) : (
//                 "Submit"
//               )}
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>
//     </Container>
//   );
// };

// export default Registration;

import React, { useEffect, useState } from "react";
import {
  Button,
  Form,
  Modal,
  Row,
  Col,
  Spinner,
  Container,
} from "react-bootstrap";

export const Registration = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    motherName: "",
    email: "",
    password: "",
    contact: "",
    department: "",
    agree: false,
  });

  const [users, setUsers] = useState([]); // Store registered users
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch users on component load
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:8000/registration/findall");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("http://localhost:8000/registration/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.studentName,
          email: formData.email,
          phone: formData.contact,
          department: formData.department,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert("Registration successful!");
        setShowModal(false);
        setFormData({
          studentName: "",
          fatherName: "",
          motherName: "",
          email: "",
          password: "",
          contact: "",
          department: "",
          agree: false,
        });
        fetchUsers(); // Refresh user list
      } else {
        alert("Error: " + (result.error || "Submit failed"));
      }
    } catch (error) {
      alert("Network error: " + error.message);
    }

    setSubmitting(false);
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Welcome to Student Registration</h2>
      <div className="text-center">
        <Button variant="primary" onClick={() => setShowModal(true)}>
          Open Registration Form
        </Button>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Student Registration</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="studentName">
                  <Form.Label>Student Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="fatherName">
                  <Form.Label>Father's Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="motherName">
                  <Form.Label>Mother's Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="motherName"
                    value={formData.motherName}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="contact">
                  <Form.Label>Contact No.</Form.Label>
                  <Form.Control
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3" controlId="department">
                  <Form.Label>Department</Form.Label>
                  <Form.Select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="AI">AI</option>
                    <option value="CIVIL">CIVIL</option>
                    <option value="MECH">MECH</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group controlId="agree" className="mb-3">
                  <Form.Check
                    type="checkbox"
                    name="agree"
                    label="I agree to the terms and conditions"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowModal(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? (
                <>
                  <Spinner animation="border" size="sm" role="status" className="me-2" />
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Display Registered Users */}
      <h3 className="mt-5">Registered Students</h3>
      <table className="table table-bordered table-hover mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.department}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">No registered students found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </Container>
  );
};

export default Registration;
