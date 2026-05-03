import React, { useEffect, useState } from "react";
import {
  Button,
  Modal,
  Form,
  Table,
  Container,
} from "react-bootstrap";

function Tabledata() {
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:8000/registration/findall");
      const json = await res.json();
      setStudents(json.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    try {
      const res = await fetch("http://localhost:8000/registration/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Student added successfully!");
        fetchData();
        handleClose();
      } else {
        alert(data.error || "Failed to add student");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (student) => {
    setEditMode(true);
    setCurrentId(student._id);
    setFormData({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
    });
    setShowModal(true);
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:8000/registration/updateuser/${currentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Student updated successfully!");
        fetchData();
        handleClose();
      } else {
        alert(data.error || "Failed to update student");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:8000/registration/deleteuser/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        alert("Student deleted successfully!");
        fetchData();
      } else {
        alert(data.error || "Failed to delete student");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setCurrentId(null);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
    });
  };

  return (
    <Container>
      <h2 className="mt-4 mb-3">Registered Students</h2>
      <Button variant="primary" onClick={() => setShowModal(true)}>
        Add New Student
      </Button>

      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stud, index) => (
            <tr key={stud._id}>
              <td>{index + 1}</td>
              <td>{stud.fullName}</td>
              <td>{stud.email}</td>
              <td>{stud.phone}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => handleEdit(stud)}
                  className="me-2"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(stud._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal for Add/Edit */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? "Edit Student" : "Add Student"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="fullName" className="mb-2">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="email" className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="phone" className="mb-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant={editMode ? "success" : "primary"}
            onClick={editMode ? handleUpdate : handleAdd}
          >
            {editMode ? "Update" : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Tabledata;
