const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "vivek",
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error("Failed to connect to MySQL. Full error:", err);
    process.exit(1);
  }
  
  console.log("Connected to MySQL server. Initializing database...");

  connection.query("CREATE DATABASE IF NOT EXISTS shoehub", (err) => {
    if (err) throw err;
    console.log("Database 'shoehub' checked/created ✅");

    connection.query("USE shoehub", (err) => {
      if (err) throw err;

      const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL
        )
      `;

      connection.query(createUsersTable, (err) => {
        if (err) throw err;
        console.log("Table 'users' checked/created ✅");
        
        console.log("Database initialized successfully!");
        connection.end();
      });
    });
  });
});
