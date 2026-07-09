import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminDashboard() {
  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [newIntern, setNewIntern] = useState({ name: '', email: '', password: '', domain: '' });
  const [newTask, setNewTask] = useState({ title: '', description: '', assignedTo: '', deadline: '' });

  const loadData = async () => {
    const i = await api.get('/interns');
    setInterns(i.data);
    const t = await api.get('/tasks');
    setTasks(t.data);
  };

  useEffect(() => { loadData(); }, []);

  const addIntern = async (e) => {
    e.preventDefault();
    await api.post('/interns', newIntern);
    setNewIntern({ name: '', email: '', password: '', domain: '' });
    loadData();
  };

  const assignTask = async (e) => {
    e.preventDefault();
    await api.post('/tasks', newTask);
    setNewTask({ title: '', description: '', assignedTo: '', deadline: '' });
    loadData();
  };

  const giveFeedback = async (taskId, feedback) => {
    await api.put(`/tasks/${taskId}/feedback`, { feedback });
    loadData();
  };

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      <section>
        <h3>Onboard Intern</h3>
        <form onSubmit={addIntern}>
          <input placeholder="Name" value={newIntern.name} onChange={e => setNewIntern({ ...newIntern, name: e.target.value })} />
          <input placeholder="Email" value={newIntern.email} onChange={e => setNewIntern({ ...newIntern, email: e.target.value })} />
          <input placeholder="Password" value={newIntern.password} onChange={e => setNewIntern({ ...newIntern, password: e.target.value })} />
          <input placeholder="Domain" value={newIntern.domain} onChange={e => setNewIntern({ ...newIntern, domain: e.target.value })} />
          <button type="submit">Add Intern</button>
        </form>
      </section>

      <section>
        <h3>Interns</h3>
        <ul>
          {interns.map(i => <li key={i._id}>{i.name} — {i.email} ({i.domain})</li>)}
        </ul>
      </section>

      <section>
        <h3>Assign Task</h3>
        <form onSubmit={assignTask}>
          <input placeholder="Title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
          <input placeholder="Description" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} />
          <select value={newTask.assignedTo} onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })}>
            <option value="">Select intern</option>
            {interns.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
          </select>
          <input type="date" value={newTask.deadline} onChange={e => setNewTask({ ...newTask, deadline: e.target.value })} />
          <button type="submit">Assign</button>
        </form>
      </section>

      <section>
        <h3>All Tasks</h3>
        {tasks.map(t => (
          <div key={t._id} className="task-card">
            <p><b>{t.title}</b> — {t.assignedTo?.name} — {t.status}</p>
            {t.submissionLink && <p>Submission: <a href={t.submissionLink} target="_blank">{t.submissionLink}</a></p>}
            <input placeholder="Feedback" defaultValue={t.feedback} onBlur={e => giveFeedback(t._id, e.target.value)} />
          </div>
        ))}
      </section>
    </div>
  );
}
