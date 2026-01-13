let name=document.querySelector("#name");
let year=document.querySelector("#year");
let email=document.querySelector("#email");
let course=document.querySelector("#course");
let form=document.querySelector("form");
let student=JSON.parse(localStorage.getItem("student"));
if(!Array.isArray(student)){
    student=[];
}
let data={
    Btech:["1st","2nd","3rd","4th"],
    MCA:["1st","2nd"],
    BCA:["1st","2nd","3rd"]
}
let editIdx=null;

// Dynamic Dropdown

course.addEventListener("change",()=>{
    year.innerHTML="<option value=''>--Year--</option>";
    data[course.value].forEach(element => {
        let opt=document.createElement("option");
        opt.text=element;
        opt.value=element;
        year.appendChild(opt);
    });
});



function show(){
    let tbody=document.querySelector("tbody");
    tbody.innerHTML="";

    student.forEach((ele,index)=>{
        let tr=document.createElement("tr");
        let delBtn=document.createElement("button");
        delBtn.innerText="DELETE";
        tr.innerHTML=`
        <td>${ele.nam}</td>
        <td>${ele.mail}</td>
        <td>${ele.ourse}</td>
        <td>${ele.ear}</td>`;
     
    // delete
    delBtn.addEventListener("click",()=>{
        student.splice(index,1);
        localStorage.setItem("student",JSON.stringify(student));
        show();
    });


    let editBtn=document.createElement("button");
    editBtn.innerText="EDIT";

    editBtn.addEventListener("click",()=>{
        if(editBtn.innerText=="EDIT"){
            name.value=ele.nam;
            email.value=ele.mail;
            course.value=ele.ourse;
         let submit=document.querySelector("form>button");
          
         submit.innerText="Update student";

            year.innerHTML="<option value=''>--Year--</option>";

            data[course.value].forEach((ele)=>{
                let op=document.createElement("option");
                op.text=ele;
                op.innerText=ele;
                year.appendChild(op);
            })
            year.value=ele.ear;
            editIdx=index;
            editBtn.innerText="CANCEL";
            tr.style.border="2px solid red"

        }else{
            form.reset();
            submit.innerText="ADD STUDENT";
            tr.style.border="none";
            editBtn.innerText="EDIT"
        }
    });
     let del=document.createElement("td");
        let edit=document.createElement("td");
        edit.appendChild(editBtn);

        del.appendChild(delBtn);
        tr.appendChild(del);
        tr.appendChild(editBtn);

        tbody.appendChild(tr);
    })
}

show();

form.addEventListener("submit",(e)=>{
    e.preventDefault();
  
   let nam=name.value;
   let mail=email.value;
   let ourse=course.value;
   let ear=year.value;

 if(nam!=""&&mail!=""&&ear!=""&&ourse!=""){
     if(editIdx===null){
     student.push({nam,mail,ourse,ear});
   }
  else{
    student[editIdx]={nam,mail,ourse,ear};
    editIdx=null;
   }
  localStorage.setItem("student",JSON.stringify(student));
   }else{
    alert("Please fill the details");
 }
   form.reset();
   show();
})


