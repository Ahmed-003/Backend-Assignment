import { useEffect, useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box
} from "@mui/material";
import { Delete, Edit, Save, Cancel } from "@mui/icons-material";
import "./App.css";
import { BASE_URI } from "./utils/uri";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // ✅ Get todos
  useEffect(() => {
    axios.get(`${BASE_URI}todos`).then((res) => setTodos(res.data));
  }, []);

  // ✅ Add todo
  const addTodo = () => {
    if (!text.trim()) return;
    axios.post(`${BASE_URI}todos`, { text }).then((res) => {
      setTodos([...todos, res.data]);
      setText("");
    });
  };

  // ✅ Delete todo
  const deleteTodo = (id) => {
    axios.delete(`${BASE_URI}todos/${id}`).then(() => {
      setTodos(todos.filter((t) => t._id !== id));
    });
  };

  // ✅ Start editing
  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditText(todo.text);
  };

  // ✅ Save edited todo
  const saveEdit = (id) => {
    axios.put(`${BASE_URI}todos/${id}`, { text: editText }).then((res) => {
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      setEditId(null);
      setEditText("");
    });
  };

  // 🎨 Common pink border style for inputs
  const pinkBorderStyle = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "pink",
      },
      "&:hover fieldset": {
        borderColor: "#ff69b4",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#ff1493",
      },
    },
  };

  // 🎨 Gradient animated border style
  const gradientBorder = {
    position: "relative",
    borderRadius: "16px",
    padding: "3px",
    background:
      "linear-gradient(270deg, #ff6ec4, #7873f5, #4ADEDE, #ff6ec4)",
    backgroundSize: "600% 600%",
    animation: "gradientAnimation 8s ease infinite",
    "@keyframes gradientAnimation": {
      "0%": { backgroundPosition: "0% 50%" },
      "50%": { backgroundPosition: "100% 50%" },
      "100%": { backgroundPosition: "0% 50%" },
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#121212",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Box sx={gradientBorder} maxWidth="sm" width="100%">
        <Card
          sx={{
            borderRadius: "13px",
            bgcolor: "#1e1e1e",
            color: "white",
            boxShadow: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{
                fontWeight: "bold",
                background: "linear-gradient(90deg,#ff6ec4,#7873f5,#4ADEDE)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% auto",
                animation: "textGradient 5s linear infinite",
                "@keyframes textGradient": {
                  "0%": { backgroundPosition: "0% center" },
                  "100%": { backgroundPosition: "200% center" },
                },
              }}
            >
              ✨ Todo App
            </Typography>

            {/* Input + Add Button */}
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
              <TextField
                fullWidth
                label="Enter todo"
                variant="outlined"
                value={text}
                onChange={(e) => setText(e.target.value)}
                InputLabelProps={{ style: { color: "#bbb" } }}
                InputProps={{
                  style: { color: "white" },
                }}
                sx={pinkBorderStyle}
              />
              <Button
                variant="contained"
                color="primary"
                onClick={addTodo}
                sx={{ borderRadius: 2 }}
              >
                Add
              </Button>
            </Box>

            {/* Todo List */}
            <List>
              {todos.map((todo) => (
                <ListItem
                  key={todo._id}
                  sx={{
                    bgcolor: "#2a2a2a",
                    mb: 1,
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  {editId === todo._id ? (
                    <Box sx={{ display: "flex", gap: 1, flex: 1 }}>
                      <TextField
                        fullWidth
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        size="small"
                        InputProps={{ style: { color: "white" } }}
                        sx={pinkBorderStyle}
                      />
                      <IconButton
                        color="success"
                        onClick={() => saveEdit(todo._id)}
                      >
                        <Save />
                      </IconButton>
                      <IconButton color="error" onClick={() => setEditId(null)}>
                        <Cancel />
                      </IconButton>
                    </Box>
                  ) : (
                    <>
                      <ListItemText
                        primary={todo.text}
                        primaryTypographyProps={{
                          fontSize: 16,
                          color: "white",
                        }}
                      />
                      <Box>
                        <IconButton
                          color="warning"
                          onClick={() => startEdit(todo)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => deleteTodo(todo._id)}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </>
                  )}
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default App;
