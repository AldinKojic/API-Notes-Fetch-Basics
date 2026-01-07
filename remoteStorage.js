function init() {
    console.log("test");
    // loadData("/name/type");
    //   postData("/name/test",{"homie": "geiler typ"});
    // deleteData("/name/-OiNnfAHMAoEibzBlwc8")
   putData("/name",{"homie": "geiler typ"});
    
}

const BASE_URL = "https://remotestorage-aca34-default-rtdb.europe-west1.firebasedatabase.app/";


async function loadData(path="") {
    let response = await fetch(BASE_URL + path +".json");
    let responseToJAson = await response.json()
    console.log(responseToJAson);
       
}

 async function postData(path ="" ,data="") {
      let response = await fetch(BASE_URL + path +".json", {
         method :"POST",
         headers: {
             "Content-Type": "application/json"
         },
         body:JSON.stringify(data)
      } );
  return responseToJAson = await response.json()
 }

async function deleteData(path="") {
       let response = await fetch(BASE_URL + path +".json", {
        method :"DELETE",
 });   
 return responseToJAson = await response.json()
    

}


async function putData(path ="" ,data="") {
     let response = await fetch(BASE_URL + path +".json", {
        method :"PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body:JSON.stringify(data)
     } );
 return responseToJAson = await response.json()
}
