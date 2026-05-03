import React, { useState } from "react";
import {
  Col, Container, Row, Card, ToggleButtonGroup, ToggleButton,
} from "react-bootstrap";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, LabelList
} from "recharts";
import { BarChart2, LayoutGrid, Users } from "lucide-react"; // optional icons

const departmentStats = [
  { category: "CO", name: "Computer", total: 180, new: 15 },
  { category: "AI", name: "AI", total: 215, new: 20 },
  { category: "ME", name: "Mechanical", total: 120, new: 12 },
  { category: "CE", name: "Civil", total: 225, new: 10 },
  { category: "MK", name: "Mechatronics", total: 105, new: 5 },
  { category: "EE", name: "Electrical", total: 90, new: 8 }
];

const Dashboard = () => {
  const [view, setView] = useState("chart");

  const toggleView = (val) => {
    setView(val);
  };

  return (
    <>
      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Dashboard</h2>
          <ToggleButtonGroup type="radio" name="view" value={view} onChange={toggleView}>
            <ToggleButton id="tbg-chart" value="chart" variant="outline-primary">
              <BarChart2 className="me-2" size={18} /> Chart
            </ToggleButton>
            <ToggleButton id="tbg-cards" value="cards" variant="outline-primary">
              <LayoutGrid className="me-2" size={18} /> Cards
            </ToggleButton>
          </ToggleButtonGroup>
        </div>

        {view === "chart" ? (
          <>
            <h4 className="text-center mb-3">Course Completion by Department</h4>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={departmentStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" fill="#1976d2">
                  <LabelList dataKey="total" position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </>
        ) : (
          <Row>
            {departmentStats.map((dept) => (
              <Col key={dept.category} md={4} className="mb-4">
                <Card className="shadow-sm h-100">
                  <Card.Body>
                    <Card.Title className="d-flex justify-content-between align-items-center">
                      <span>{dept.category} ({dept.name})</span>
                      <Users size={20} />
                    </Card.Title>
                    <Card.Text className="mt-3">
                      <strong>Total Students:</strong> {dept.total}
                      <br />
                      <strong>New Students:</strong> {dept.new}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  );
};

export default Dashboard;
