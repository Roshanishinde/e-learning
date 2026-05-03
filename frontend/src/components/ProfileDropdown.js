import React from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { FaUser, FaEdit, FaTrash, FaBan, FaUnlock } from 'react-icons/fa';

const ProfileDropdown = () => {
  return (
    <DropdownButton
      id="dropdown-basic-button"
      title={
        <>
          <FaUser className="me-1" />
          User
        </>
      }
      variant="primary"
      align="end"
    >
      <Dropdown.Item href="#/edit">
        <FaEdit className="me-2" />
        Edit
      </Dropdown.Item>
      <Dropdown.Item href="#/delete">
        <FaTrash className="me-2" />
        Delete
      </Dropdown.Item>
      <Dropdown.Item href="#/ban">
        <FaBan className="me-2" />
        Ban
      </Dropdown.Item>
      <Dropdown.Divider />
      <Dropdown.Item href="#/make-admin">
        <FaUnlock className="me-2" />
        Make admin
      </Dropdown.Item>
    </DropdownButton>
  );
};

export default ProfileDropdown;