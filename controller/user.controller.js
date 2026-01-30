const users = require("../data/user");

const registerUser =  (req, res) => {
    const {name, email, password} = req.body;

    if(!name || !email || !password){
        return res.status(400).send("Need All The Required Fields");
    }

    const duplicateUserData = users.find(user => user.email == email);

    if(duplicateUserData){
        return res.status(409).send("User Already Found");
    }

    const newUser = {name, email, password};

    users.push(newUser);
    
    return res.status(201).send("User Registered Succesfully");
};

const getUsers = (req, res) => {
    return res.send(users);
};

module.exports = {registerUser, getUsers};