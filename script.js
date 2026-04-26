function saveData(event){
event.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;

if(name=="" || email=="" || message==""){
alert("Please fill all fields");
return;
}

let submissions=JSON.parse(localStorage.getItem("data")) || [];

submissions.push({
name:name,
email:email,
message:message
});

localStorage.setItem("data",JSON.stringify(submissions));

alert("Data Saved Successfully");

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("message").value="";
}

function showData(){

let submissions=JSON.parse(localStorage.getItem("data")) || "";

let output=document.getElementById("output");

if(submissions.length==0){
output.innerHTML="<h3>No Data Found</h3>";
return;
}

let result="";

submissions.forEach(function(item){
result += `
<div class="card">
<h3>${item.name}</h3>
<p>${item.email}</p>
<p>${item.message}</p>
</div>
`;
});

output.innerHTML=result;
}