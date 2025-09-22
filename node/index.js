const express = require("express");
const mysql = require("mysql2");

const app = express();
const port = 3000;

const config = {
  host: "db",
  user: "root",
  password: "root",
  database: "nodedb"
};

const connection = mysql.createConnection(config);

// cria tabela se não existir
connection.query(`CREATE TABLE IF NOT EXISTS people (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255))`);

app.get("/", (req, res) => {
  const name = "FullCycle";
  connection.query(`INSERT INTO people(name) VALUES(?)`, [name]);

  connection.query("SELECT name FROM people", (err, results) => {
    if (err) {
      res.send("Erro ao consultar banco");
      return;
    }

    let response = "<h1>Full Cycle Rocks!</h1>";
    response += "<ul>";
    results.forEach(row => {
      response += `<li>${row.name}</li>`;
    });
    response += "</ul>";

    res.send(response);
  });
});

app.listen(port, () => {
  console.log(`App rodando na porta ${port}`);
});