const express = require('express');
const app = express();
const port = 3000
const path = require('path');
const fs = require('fs');

app.use(express.json());

function Q1(){
    app.use(express.json());
    app.post("/users" , (req , res)=>{
       const  data = fs.readFileSync("data.json" , "utf-8");
        const users = JSON.parse(data);
        const { email} = req.body;
        const emailExists = users.some(user => user.email === email);
        if (emailExists){
           return  res.status(400).send("Email already exists");
        }
        else{
            users.push(req.body);
            fs.writeFileSync("data.json" , JSON.stringify(users , null , 2));
            return res.status(201).send("User created successfully");

        }
    })
}

// Q1();

// Q2();

function Q2(){
    app.patch("/user/:id", (req, res) => {
        const data = fs.readFileSync("data.json", "utf-8");
        const users = JSON.parse(data);
        const id = parseInt(req.params.id);
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            return res.status(404).send("User not found");
        }
        const { name, age, email } = req.body;
        if (name !== undefined) users[userIndex].name = name;
        if (age !== undefined) users[userIndex].age = age;
        if (email !== undefined) {
            const emailExists = users.some((user, index) => user.email === email && index !== userIndex);
            if (emailExists) {
                return res.status(400).send("Email already exists");
            }
            users[userIndex].email = email;
        }
        fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
        return res.status(200).send("User updated successfully");
    });
}
// Q2();

function Q3(){
    app.delete("/user/:id", (req, res) => {
        const data = fs.readFileSync("data.json", "utf-8");
        const users = JSON.parse(data);
        const id = parseInt(req.params.id || req.body.id);
        if (!id) {
            return res.status(400).send("User ID is required");
        }
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            return res.status(404).send("User not found");
        }
        users.splice(userIndex, 1);
        fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
        return res.status(200).send("User deleted successfully");
    });
}
// Q3();

function Q4(){
    app.get("/user", (req, res) => {
        const data = fs.readFileSync("data.json", "utf-8");
        const users = JSON.parse(data);
        const name = req.query.name;
        if (!name) {
            return res.status(400).send("Name query parameter is required");
        }
        const user = users.find(user => user.name === name);
        if (!user) {
            return res.status(404).send("User not found");
        }
        return res.json(user);
    });
}

// Q4();

function Q5 (){
     app.use(express.json());
    app.get("/users" , (req , res)=>{
       const  data = fs.readFileSync("data.json" , "utf-8");
        const users = JSON.parse(data);
        res.send(users);
    })
}
// Q5();


function Q6 (){
    app.get("/user/:minAge", (req, res) => {
        const data = fs.readFileSync("data.json", "utf-8");
        const users = JSON.parse(data);
        const minAge = parseInt(req.params.minAge);
        if (isNaN(minAge)) {
            return res.status(400).send("Invalid minAge parameter");
        }
        const filteredUsers = users.filter(user => user.age >= minAge);
        return res.json(filteredUsers);

    });

}
// Q6();

function Q7 (){
    app.get("/user/:id", (req, res) => {
        const data = fs.readFileSync("data.json", "utf-8");
        const users = JSON.parse(data);
        const id = parseInt(req.params.id || req.body.id);
        if (!id) {
            return res.status(400).send("User ID is required");
        }
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            return res.status(404).send("User not found");
        }
        return res.status(200).send(users[userIndex]);

    });
}
// Q7();


// part 2  في صوره 



















app.listen(port , ()=>{
    console.log(`Server is running on ${port}`);
})



