class Employee {
  constructor(id, name, department) {
    this.id = id;
    this.name = name;
    this.department = department;
  }
}

class Manager extends Employee {
  constructor(id, name, department) {
    super(id, name, department);
    this.role = "Manager";
  }
}

class Developer extends Employee {
  constructor(id, name, department) {
    super(id, name, department);
    this.role = "Developer";
  }
}

class Intern extends Employee {
  constructor(id, name, department) {
    super(id, name, department);
    this.role = "Intern";
  }
}

module.exports = { Employee, Manager, Developer, Intern };
