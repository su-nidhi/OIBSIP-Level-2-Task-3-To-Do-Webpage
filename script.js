let input=document.querySelector(".input");
let ul=document.querySelector(".list");

//functin used  add task in the to-do list app

function addtask(){
    if(input.value===""){
        alert("add some task");
    }else{
        let li=document.createElement("li");
        li.innerHTML=input.value;
        ul.append(li);
        let span=document.createElement("span");
        span.innerHTML="X";
        li.append(span)
    }
    input.value="";
    savedata();
}


//addeventlistner used for checked and uncheked and remove the task

ul.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        savedata();
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
    }
},false);

// this function is create for save data when we refresh task did not remove
 

function savedata(){
localStorage.setItem("data",ul.innerHTML)
}
function showtask(){
    ul.innerHTML=localStorage.getItem("data")
}
showtask();




