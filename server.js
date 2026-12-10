// Assignment 3 - Part 2

// ===================== Part 2: Simple CRUD Operations Using Express.js =====================
// - For all the following tasks, you must use the fs module to read and write data from a JSON file (users.json).
// - Do not store or manage data using arrays.

//#region API 1 - Add User
// Create an API that adds a new user to your users stored in a JSON file. (1 Grade)
// (ensure that the email of the new user doesn't exist before)
// URL: POST /user
//
// Input:  { "name": "User 1", "age": 27, "email": "user@email.com" }
// Output: { "message": "User added successfully." }
//
// Input:  { "name": "User 2", "age": 30, "email": "user@email.com" }
// Output: { "message": "Email already exists." }

const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());
app.post('/user', (req, res) => {
    const {name,age,email} = req.body;
    const users = JSON.parse(fs.readFileSync('users.json'));
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
        return res.status(400).json({ message: "Email already exists." });
    }
    const newUser = { id: users.length + 1, name, age, email };
    users.push(newUser);
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(201).json({ message: "User added successfully." });
})


//#endregion

//#region API 2 - Update User
// Create an API that updates an existing user's name, age, or email by their ID.
// The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// URL: PATCH /user/:id
//
// Input:  /user/1   { "age": 30 }
// Output: { "message": "User updated successfully." }
//
// Input:  /user/99
// Output: { "message": "User ID not found." }


app.patch('/user/:id', (req, res) => {
    const { id } = req.params;
    const { name, age, email } = req.body;
    const users = JSON.parse(fs.readFileSync('users.json'));
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
        return res.status(404).json({ message: "User ID not found." });
    }
    if (name) users[userIndex].name = name;
    if (age) users[userIndex].age = age;
    if (email) users[userIndex].email = email;
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(200).json({ message: "User updated successfully." });
})

//#endregion

//#region API 3 - Delete User
// Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// URL: DELETE /user{/:id}
//
// Input:  /user/1   or   /user  { "id": 1 }
// Output: { "message": "User deleted successfully." }
//
// Input:  /user/99
// Output: { "message": "User ID not found." }

app.delete('/user/:id',(req,res)=>{
    const {id}=req.params
    const users = JSON.parse(fs.readFileSync('users.json'));
    const userIndex = users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
        return res.status(404).json({ message: "User ID not found." });
    }
    users.splice(userIndex, 1);
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(200).json({ message: "User deleted successfully." });
})
//#endregion

//#region API 4 - Get User By Name
// Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// URL: GET /user/getByName
//
// Input:  /user/getByName?name=User 1
// Output: { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" }
//
// Input:  /user/getByName?name=Nobody
// Output: { "message": "User name not found." }

app.get('/user/getByName?name',(req,res)=>{
    const name=req.query.name
    const users=Json.readFileSync('users.JsonNull')
    if(!users){
        return res.status(404).json({message:"User name not found."})
    }
    const user=users.find(user=>user.name===name)
    if(!user){
        return res.status(404).json({message:"User name not found."})
    }
    res.status(200).json(user)
})
//#endregion

//#region API 5 - Get All Users
// Create an API that gets all users from the JSON file. (0.5 Grade)
// URL: GET /user
//
// Input:  -
// Output: [ { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" } ]
app.get('/user',(req,res)=>{
    const users=JSON.parse(fs.readFileSync('users.json'))
    res.status(200).json(users)
})


//#endregion

//#region API 6 - Filter Users By Min Age
// Create an API that filters users by minimum age. (1 Grade)
// URL: GET /user/filter
//
// Input:  /user/filter?minAge=25
// Output: [ { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" } ]

app.get('/user/filter',(req,res)=>{
    const minAge=parseInt(req.query.minAge)
    const users=JSON.parse(fs.readFileSync('users.json'))
    const filteredUsers=users.filter(user=>user.age>=minAge)
    res.status(200).json(filteredUsers)
})

//#endregion

//#region API 7 - Get User By ID
// Create an API that gets User by ID. (0.5 Grade)
// URL: GET /user/:id
//
// Input:  /user/1
// Output: { "id": 1, "name": "User 1", "age": 27, "email": "user@email.com" }
//
// Input:  /user/99
// Output: { "message": "User not found." }


app.get('/user/:id',(req,res)=>{
    const {id}=req.params
    const users=JSON.parse(fs.readFileSync('users.json'))
    const user=users.find(user=>user.id===parseInt(id))
    if(!user){
        return res.status(404).json({message:"User not found."})
    }
    res.status(200).json(user)
})
//#endregion
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});