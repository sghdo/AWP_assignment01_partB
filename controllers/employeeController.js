const { Manager, Developer, Intern } = require("../models/employee");
const employees = require("../data/employeeData");

exports.addEmployee = (req, res) => {
  const { id, name, department, role } = req.body;

  let newEmployee;

  if (role === "Manager") {
    newEmployee = new Manager(id, name, department);
  } else if (role === "Developer") {
    newEmployee = new Developer(id, name, department);
  } else if (role === "Intern") {
    newEmployee = new Intern(id, name, department);
  } else {
    return res.status(400).json({ message: "Invalid role." });
  }

  employees.push(newEmployee);

  res.json({
    message: "Employee added successfully",
    data: newEmployee,
  });
};

exports.getEmployees = (req, res) => {
  res.json(employees);
};

exports.getEmployeeById = (req, res) => {
  const id = req.params.id;
  const employee = employees.find((e) => String(e.id) === String(id));

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json(employee);
};

exports.deleteEmployee = (req, res) => {
  const id = req.params.id;

  const index = employees.findIndex((e) => String(e.id) === String(id));

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  employees.splice(index, 1);
  res.json({ message: "Employee deleted successfully" });
};
