const express = require("express");
const app = express();
let port = 3000;
let users = require("./users.json");

// Get all users

app.get("/user", (req, res, next) => {
  console.log({ users });
  return res.status(200).json(users);
});

//----------------------------------------------------------

// Get user By name:
app.get("/user/getByName", (req, res, next) => {
  const { name } = req.query;
  const result = users.filter((user) => {
    return user.name.includes(name);
  });
  return res.status(200).json({ message: "Done search", result });
});


// -----------------------------------------------------------

// Get user by age
app.get("/user/filter", (req, res, next) => {
  const { minAge } = req.query;
  const result = users.filter((user) => {
    return user.age >= minAge;
  });
  return res.status(200).json({ message: "Done search", result });
});

// ------------------------------------------------------------

//Get user by id

app.get("/user/:userId", (req, res, next) => {
  // console.log({params : req.params});

  let { userId } = req.params;

  let findUser = users.find((user) => user.id == userId);

  if (findUser) {
    return res.status(200).json(findUser);
  }
  return res.status(404).json({ message: "user not found " });
});




// ----------------------------------------------------

// Middleware
// let parseJson = (req, res, next) => {
//     let data = " "
//     req.on("data", (chunk) => {
//         data += chunk
//     })
//     req.on("end", () => {
//         req.body = JSON.parse(data)
//         next()
//     })
// }

app.use(express.json());

// ---------------------------------------------------

// Add user
app.post("/user", (req, res, next) => {
  console.log({ body: req.body });

  let { id, name, age, email } = req.body;

  if (users.length == 0) {
    id = 1;
  } else {
    id = users[users.length - 1].id + 1;
  }

  let findUser = users.find((user) => user.email === email);
  if (findUser) {
    return res.status(409).json({ message: "User already exists" });
  } else {
    users.push({ id, name, age, email });
    return res.status(201).json({ message: "User created successfully" });
  }
});

// ---------------------------------------------------

// Update user

app.patch("/user/:userId", (req, res, next) => {
  let { userId } = req.params;
  let { name, age, email } = req.body;
  const checkExistUser = users.find((user) => {
    return user.id == userId;
  });
  if (checkExistUser) {
    if (name) checkExistUser.name = name;
    if (age) checkExistUser.age = age;

    return res
      .status(200)
      .json({ message: "user updated successfully " }, checkExistUser);
  }
  return res.status(404).json({ message: "user id not found " });
});

// ---------------------------------------------

// Delete user
app.delete("/user{/:userId}", (req, res, next) => {

  let { userId } = req.params;

  let { id } = req.body ?? {};

  const targetId = userId ?? id;

  let findUser = users.find((user) => user.id == targetId);
  console.log({ findUser });

  if (findUser) {
    users.splice(users.indexOf(findUser), 1);
    return res.status(200).json({ message: "user deleted successfully " });
  }
  // else if (user) {

  // }
  else {
    return res.status(404).json({ message: "user id not found " });
  }
});




app.listen(port, () => {
  console.log(`Server is running on port ... ${port}`);
});

//---------------------------------------------------------

// Bouns

// /**
//  * @param {string[]} strs
//  * @return {string}
//  */
// var longestCommonPrefix = function(strs) {
    
//   let prefix = strs[0];

//   for (let i = 1; i < strs.length; i++) {
 
//     while (!strs[i].startsWith(prefix)) {
//       prefix = prefix.slice(0, -1);
      
//     }
//   }

//   return prefix;
// }