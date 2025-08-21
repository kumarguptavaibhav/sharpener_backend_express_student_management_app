const db = require("../utils/sqlConnection");

const addUser = (req, res) => {
  try {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
      let error = new Error("Invalid Payload");
      error.statusCode = 400;
      throw error;
    }
    const createQuery =
      "Insert into newstudents(name, email, age) values(?, ?, ?)";
    db.execute(createQuery, [name, email, age], (err) => {
      if (err) throw err;
    });
    res.status(200).json({ error: false, data: { name, email } });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const getUsers = (req, res) => {
  try {
    const selectQuery = "select * from newstudents";
    db.execute(selectQuery, (err, result) => {
      if (err) throw err;
      res.status(200).json({ error: false, data: result });
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const getUsersById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const selectQuery = "select * from newstudents where id = ?";
    db.execute(selectQuery, [id], (err, result) => {
      if (err) throw err;
      res.status(200).json({ error: false, data: result });
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const deleteUser = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const selectQuery = "delete from newstudents where id = ?";
    db.execute(selectQuery, [id], (err, result) => {
      if (err) throw err;
      if (result.affectedRows === 0) {
        let error = new Error("Student not found");
        error.statusCode = 404;
        throw error;
      }
      res.status(200).json({ error: false, data: "Deleted successfully" });
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

const editUser = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;
    if (!name && !email) {
      let error = new Error("Invalid Payload");
      error.statusCode = 400;
      throw error;
    }
    const updateQuery =
      "update newstudents set name = ?, email = ? where id = ?";
    db.execute(updateQuery, [name, email, id], (err, result) => {
      if (err) throw err;
      if (result.affectedRows === 0) {
        let error = new Error("Student not found");
        error.statusCode = 404;
        throw error;
      }
      res.status(200).json({ error: false, data: "Updated successfully" });
    });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: true, data: err.message });
  }
};

module.exports = { addUser, getUsers, getUsersById, deleteUser, editUser };
