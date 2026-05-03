import React from "react";
import { Modal, Button } from "react-bootstrap";

const Logout = ({ show, onClose, onLogout }) => {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Log Out</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Are you sure you want to log out?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onLogout}>
          Log Out
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Logout;
