const mysql = require("mysql2");
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Vkg2005@",
  database: "testdb",
});
connection.connect((err) => {
  if (err) {
    console.log("Connection Error: ", err);
    return;
  }
  console.log("Connection has been created");
});

module.exports = connection;
