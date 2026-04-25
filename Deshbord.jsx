import React, { useState } from 'react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([
    "I will wake up at 8 in the morning",
    "I will practice html for 1 hour",
    "I will give time for 2 hours css",
    "Then I will have breakfast"
  ]);
  const [inputValue, setInputValue] = useState('');

  // Function to add a new task
  const handleAddTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, inputValue]);
      setInputValue(''); // Clear input after adding
    }
  };

  // Function to delete a task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Input Section */}
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Enter a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleAddTask} style={styles.addButton}>
            Add
          </button>
        </div>

        {/* List Section */}
        <div style={styles.listContainer}>
          {tasks.map((task, index) => (
            <div key={index} style={styles.taskItem}>
              <span style={styles.taskText}>{task}</span>
              <button 
                onClick={() => deleteTask(index)} 
                style={styles.deleteButton}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Internal CSS Styles
const styles = {
  container: {
    backgroundColor: '#3b82f6', // Matching the blue background
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif'
  },
  card: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    width: '450px'
  },
  inputGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px'
  },
  input: {
    flex: 1,
    padding: '10px',
    borderRadius: '6px',
    border: '2px solid #3b82f6',
    fontSize: '16px'
  },
  addButton: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  taskItem: {
    backgroundColor: '#dcfce7', // Light green background
    border: '1px solid #bbf7d0',
    padding: '10px 15px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  taskText: {
    color: '#1f2937',
    fontSize: '14px'
  },
  deleteButton: {
    backgroundColor: '#1e3a8a', // Dark blue/purple button
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '5px 8px',
    cursor: 'pointer'
  }
};

export default Dashboard;
