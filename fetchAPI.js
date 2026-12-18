async function getUser(id) {
    url = "http://localhost:3000/employees";//nest js backend end-point
    
    if(typeof id === "number") {
        url += `/${id}`;
    }

    const response = await fetch(url, {
        method:"GET",
        headers: {
            "Content-Type":"application/json"
        },
    });

    const data = await response.json();

    console.log(data);
    
}

getUser(23);