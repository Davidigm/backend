import express from "express";
import cors from "cors";
import connection from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/alumnos", (req, res) => {
    const { nombre, edad, curso } = req.body;
    const sql = "INSERT INTO alumnos (nombre, edad, curso) VALUES (?, ?, ?)";
    connection.query(sql, [nombre, edad, curso], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Alumno agregado correctamente", id: result.insertId });
    });
});

app.get("/api/alumnos", (req, res) => {
    const sql = "SELECT * FROM alumnos";
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
