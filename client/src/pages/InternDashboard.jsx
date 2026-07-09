import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function InternDashboard() {
  const [tasks, setTasks] = useState([]);
  const name = localStorage.getItem('name');

  const loadTasks = async () => {
    const res = await api.get('/tasks/my');
    setTasks(res.data);
  };

  useEffect(() => { loadTasks(); }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/tasks/${id}`, { status });
    loadTasks();
  };

  const submitLink = async (id, link) => {
    await api.put(`/tasks/${id}`, { submissionLink: link });
    loadTasks();
  };

  return (
    <div className="dashboard">
      <h2>Welcome, {name}</h2>
      {tasks.map(t => (
        <div key={t._id} className="task-card">
          <p><b>{t.title}</b></p>
          <p>{t.description}</p>
          <p>Deadline: {t.deadline ? new Date(t.deadline).toLocaleDateString() : 'N/A'}</p>
          <select value={t.status} onChange={e => updateStatus(t._id, e.target.value)}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <input placeholder="Submission link" defaultValue={t.submissionLink} onBlur={e => submitLink(t._id, e.target.value)} />
          {t.feedback && <p>Feedback: {t.feedback}</p>}
        </div>
      ))}
    </div>
  );
}