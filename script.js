const Api_url="http://localhost:8080/Recipe";

//Add 

async function AddRecipe(){
let name=document.getElementById("name").value
let type=document.getElementById("type").value
let time=document.getElementById("time").value
let level=document.getElementById("level").value
let ins=document.getElementById("ins").value

const object={
    recipe_name:name,
    typeofRecipe:type,
    time:time,
    level:level,
    instructions:ins
}

await fetch(`${ Api_url}/Insert`,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(object)
});

document.getElementById("name").value="";
document.getElementById("type").value="";
document.getElementById("time").value="";
document.getElementById("level").value="";
document.getElementById("ins").value="";

ViewRecipe();
}


// View

async function ViewRecipe(){ 
    const recipe=await fetch(`${Api_url}/View`)
    const response=await recipe.json();
 
    const body=document.getElementById("Values")
    body.innerHTML="";

    response.forEach((reci ,index)=>{
        body.innerHTML+=`
        <tr>
        <td>${index+1}</td>
        <td onclick="makeEditable(this,${reci.id},'recipe_name')">${reci.recipe_name}</td>
        <td onclick="makeEditable(this,${reci.id},'typeofRecipe')">${reci.typeofRecipe}</td>
        <td onclick="makeEditable(this,${reci.id},'time')">${reci.time}</td>
        <td onclick="makeEditable(this,${reci.id},'level')">${reci.level}</td>
        <td onclick="makeEditable(this,${reci.id},'instructions')">${reci.instructions}</td>
        <td>
        <button class="Del_btn" onclick="deleteRecipe(${reci.id})">Delete</button>
        </td>
        </tr>`
    });

}

ViewRecipe();



// Edit

function makeEditable(cell,id,field){
     if(cell.isContentEditable) return;

     const old_value=cell.innerText

    //  Make cell editable
    cell.contentEditable=true
    cell.focus()

    // Save changes on enter

    cell.addEventListener("keydown",async function handler(e){
       if(e.key==="Enter") {
        e.preventDefault();

       const new_value=cell.innerText.trim();

       if(old_value!==new_value){
         await fetch(`${Api_url}/Update/${id}`,{
            method:"PATCH",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({[field]:new_value})
         });
       }

       cell.contentEditable=false;
       cell.style.backgroundColor = "";
       cell.removeEventListener("keydown",handler);
       ViewRecipe();

    }});
}


// Delete

async function deleteRecipe(id){
    await fetch(`${Api_url}/delete/${id}`,{
        method:"DELETE",
    });

    ViewRecipe();
}


// Validation


function Validation(){
let name=document.getElementById("name").value
let type=document.getElementById("type").value
let time=document.getElementById("time").value
let level=document.getElementById("level").value
let ins=document.getElementById("ins").value

if(name.trim()==null || name==""){
    alert("Please enter a Recipe name");
    return false;
}

if(type.trim()==null || type==""){
    alert("Please enter a type ");
    return false;
}

if(time.trim()==null || time==""){
    alert("Please enter a time");
    return false;
}

if(level.trim()==null || level==""){
    alert("Please enter a level ");
    return false;
}

if(ins.trim()==null || ins==""){
    alert("Please enter a time");
    return false;
}

 AddRecipe();
 return true;

}
