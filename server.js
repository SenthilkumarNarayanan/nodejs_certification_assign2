const e = require('express');
const express = require('express');
const { request } = require('https');
const app = express();
const fs = require('fs').promises;

app.get('/employees', async (req, res) => {
    try {
        const data = await fs.readFile('Data/employees.json', 'utf-8');
        res.json(JSON.parse(data));
    }
    catch (err) {
        console.error('Error reading employees.json:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }   });

app.get('/employee/:id', async (req, res) => {
    const employeeId = parseInt(req.params.id);
    if (isNaN(employeeId)) {
        return res.status(400).json({ error: 'Invalid employee ID' });
    }
    try {
        const data = await fs.readFile('Data/employees.json', 'utf-8');
        const jsonData = JSON.parse(data);
        const employees = jsonData.employees;
        const employee = employees.find(emp => emp.employeeId === employeeId);
                    console.log(employee);

        if (employee) {
            res.json(employee);
            console.log(employee);
        }     } catch (err) {
        console.error('Error reading employee.json:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/projects', async (req, res) => {
    try {
        const data = await fs.readFile('Data/projects.json', 'utf-8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error('Error reading projects.json:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }});
app.get('/project/:id', async (req, res) => {
    const projectId = parseInt(req.params.id);

    try {
        const data = await fs.readFile('Data/projects.json', 'utf-8');
        const jsonData = JSON.parse(data);
        const projects = jsonData.projects;
        const project = projects.find(proj => proj.projectId === projectId);
        if (project) {
            res.json(project);
        } else {
            res.status(404).json({ error: 'Project not found' });
        }} catch (err) {
        console.error('Error reading projects.json:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }});

app.get('/employees/:id/projects', async (req, res) => {
    const employeeId = parseInt(req.params.id);
    try {
        const employeeData = await fs.readFile('Data/employee.json', 'utf-8');
        const employees = JSON.parse(employeeData);
        const employee = employees.find(emp => emp.employeeId === employeeId);
        if (employee) {
            const projectData = await fs.readFile('Data/projects.json', 'utf-8');
            const projects = JSON.parse(projectData);
            const employeeProjects = projects.filter(proj => proj.projectId === employee.projectId);
            res.json(employeeProjects);
        } else {
            res.status(404).json({ error: 'Employee not found' });
        }
    } catch (err) {
        console.error('Error reading files:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }});
app.get('/getemployeedetails/:id', async (req, res) => {
    const employeeId = parseInt(req.params.id);
    try {
        const employeeData = await fs.readFile('Data/employees.json', 'utf-8');
        const empjsonData = JSON.parse(employeeData);
        const employees = empjsonData.employees;
        const empProjectId=employees.find(emp => emp.employeeId === employeeId).projectId
        const employee = employees.find(emp => emp.employeeId === employeeId);
        if (empProjectId) {
            const employeewithprojectdetails=empProjectId
            const projectData = await fs.readFile('Data/projects.json', 'utf-8');
            const projectsJsondata = JSON.parse(projectData);
            const projects = projectsJsondata.projects;
            const projectDetails = projects.find(proj => proj.projectId === employeewithprojectdetails);
            res.json({ employee, projectDetails });
        } else {
            res.status(404).json({ error: 'Employee not found' });
        }
    } catch (err) {
        console.error('Error reading employee details:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
   
});

const url = "https://5c055de56b84ee00137d25a0.mockapi.io/api/v1/employees";

async function getEmployees() {
    try {
        const res = await fetch(url);
        const data = await res.json();
        for (let i = 0; i < data.length; i++) {
        console.log("Emp:",data[i].name,"EmpId:",data[i].id,"Date:",data[i].createdAt);
        }
    } catch (err) {
        console.log(err);
    }
}

getEmployees();

const PORT = 3000;  
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});