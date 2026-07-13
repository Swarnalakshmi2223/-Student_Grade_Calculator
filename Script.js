   calculate.addEventListener('click', function() {

    let name = document.getElementById('name').value.trim();

    let num1 = parseFloat(document.getElementById('english').value);
    let num2 = parseFloat(document.getElementById('math').value);
    let num3 = parseFloat(document.getElementById('science').value);

    let error=document.getElementById('error');
    error.innerHTML="";

    //validation1
    if(name === "" || isNaN(num1) || isNaN(num2) || isNaN(num3)){
        error.innerHTML="Please fill all the fields";
        return;
    }

    //validation2
    let namepattern = /^[A-Za-z\s]+$/;
    if (!namepattern.test(name)) {
        error.innerHTML="Please enter a valid name (only letters and spaces are allowed)";
        return;
    }


    //validation3
    if(num1<0 || num1>100 || num2<0 || num2>100 || num3<0 || num3>100){
        error.innerHTML="Please enter valid marks (0-100)";
    }


    let total = num1 + num2 + num3;
    console.log(total);

    let average = total / 3;
    console.log(average);

    if(average >= 90){
        var Grade = "A+";
    }
    else if(average >= 80){
         Grade = "A";
    }
    else if(average >= 70){
         Grade = "B";
    }
    else if(average >= 60){
         Grade = "C";
    }
    else {
        Grade = "Fail";
    }

    
   const display = document.getElementById('display-container');
   display.innerHTML = `
   <p><strong>NAME: </strong> ${name}</p>
   <p><strong>TOTAL: </strong> ${total}</p>
   <p><strong>AVERAGE: </strong> ${average}</p>
   <p><strong>GRADE: </strong> ${Grade}</p>`;
});


function clearForm() {
  document.getElementById("name").value="";
  document.getElementById("english").value="";
  document.getElementById("math").value="";
  document.getElementById("science").value="";
  document.getElementById('display-container').innerHTML = "";
  document.getElementById('error').innerHTML = "";
}
