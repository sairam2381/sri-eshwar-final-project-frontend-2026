import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Grid,
  Card,
  StatNumber,
  Button,
} from "../styles";
import api from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const nav = useNavigate();

  // TODO: Load dashboard counts and the current user's role.
  async function loadDashboard() {
    try {
      const response = await api.get("/task/getAllTaskStats");
      setData(response.data.data);
    } catch (e) {
      console.log("Error:", e);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>Dashboard</Title>
          <Muted>Simple task management for your workspace.</Muted>
        </div>
        <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
      </HeaderRow>
      <Grid>
        <Card>
          <Muted>Total Tasks</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>
        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>
        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>
        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>
      <Card>
        <h3>Quick overview</h3>
        <p>Use Tasks to manage work in your workspace.</p>
      </Card>
    </>
  );
}
