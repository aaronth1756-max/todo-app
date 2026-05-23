document.addEventListener("DOMContentLoaded",loadtasks);
document.getElementById("addbtn").addEventListener("click",addtask);
function addtask(){
    const title=document.getElementById("title").value;
    const description=document.getElementById("description").value;
    if(title.trim()===""){
        alert("Please enter a task title");
        return;
    }
    const formdata=new FormData();
    formdata.append("title",title);
    formdata.append("description",description);
    fetch("add_tasks.php",{
        method:"POST",
        body:formdata
    })
    .then(response=>response.json())
    .then(data=>{
        if(data.success){
            document.getElementById("title").value="";
            document.getElementById("description").value="";
            loadtasks();
        }
        else{
            alert("Error"+data.message);
        }
    });
}

function loadtasks(){
    fetch("get_tasks.php")
    .then(response=>response.json())
    .then(tasks=>{
        const tasklist=document.getElementById("tasklist");
        tasklist.innerHTML="";
        if(tasks.length===0){
            tasklist.innerHTML=`
            <p class="empty-message">
            No tasks available.
            </p>
            `;
            return;
        }
        tasks.forEach(task=>{
            
            tasklist.innerHTML+=`
            <div class="task ${task.status==="completed"? "completedtask":""}">
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p>Status:${task.status}</p>
            <button onclick="completetask(${task.id})"
            ${task.status==="completed" ? "disabled" : ""}>
            Complete
            </button>
            <button onclick="deletetask(${task.id})">
            Delete
            </button>
            </div>
            `;
        });
    });
}

function completetask(id){
    const formdata=new FormData();
    formdata.append("id",id);
    fetch("update_tasks.php",{
        method:"POST",
        body:formdata
    })
    .then(response=>response.json())
    .then(data=>{
        if(data.success){
            loadtasks();
        }
        else{
            alert("Error updating task");
        }
    });
}

function deletetask(id){
    const confirmdelete=confirm("Are you sure you want to delete this task?");
    if(!confirmdelete){
        return;
    }
    const formdata=new FormData();
    formdata.append("id",id);
    fetch("delete_tasks.php",{
        method:"POST",
        body:formdata
    })
    .then(response=>response.json())
    .then(data=>{
        if(data.success){
            loadtasks();
        }
        else{
            alert("Error deleting tasks");
        }
    });
}