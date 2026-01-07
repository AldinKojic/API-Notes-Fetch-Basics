let users = [];
const BASE_URL =
  "https://remotestorage-aca34-default-rtdb.europe-west1.firebasedatabase.app/";

async function onloadFunc() {
  let userResponse = await getAllUser("name");

  let UserKeysArray = Object.keys(userResponse);

  for (let index = 0; index < UserKeysArray.length; index++) {
    users.push({
         id:UserKeysArray[index],
        user : userResponse[UserKeysArray[index]],
    });
  }


 await addEditSingleUser(users[1].id, { name: "Gojo" })

  console.log(users);

 
}

async function putData(path = "", data = {}) {
  let response = await fetch(BASE_URL + path + ".json", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return (responseToJAson = await response.json());
}

async function addEditSingleUser(id = 45, user = { name: "Sukuna" }) {
  putData(`name/${id}`, user);
}

async function getAllUser(path) {
  let response = await fetch(BASE_URL + path + ".json");
  return (responseToJson = await response.json());
}
