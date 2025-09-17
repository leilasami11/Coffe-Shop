let dark = document.getElementById('theme-toggle');
let logo = document.getElementById('logoo');

//Dark Mode Start
dark.addEventListener("click",function(){
    document.body.classList.toggle('dark-mode');

    if(logo.src.includes("logo.png"))
    {
    logo.src="6041860835111980423_121.jpg";
    }else{
        logo.src="logo.png";
    }

    if(document.body.classList.contains('dark-mode'))
    {
        localStorage.setItem("theme","dark-mode");
    }else{
        localStorage.setItem("theme","light");
    }
});

window.onload = function(){
    if(localStorage.getItem("theme")==="dark-mode")
    {
        document.body.classList.add("dark-mode");
        logo.src="6041860835111980423_121.jpg";

     }else{
        document.body.classList.remove("dark-mode");
        logo.src="logo.png";
    } 
}
//Dark Mode End

// Scroll Button Start
let btnscroll = document.getElementById('scrollTopBtn');
onscroll = function()
{
if(scrollY>=400)
{
    btnscroll.style.display = 'block';
}else{
    btnscroll.style.display = 'none';
}
}
btnscroll.onclick = function()
{
    scroll({
        top:0,
        behavior:"smooth"
    })
 }
 // Scroll Button End


 //Form In Contact Section Start
 let form = document.getElementById('contactForm');

 form.addEventListener("submit",function(e){
    e.preventDefault();
    validateForm();
 });

   function validateForm()
   {
    let hasError = false;

    let name = document.getElementById('name');
    let email = document.getElementById('email');
    let persons = document.getElementById('persons');
    let time = document.getElementById('time');
    let date = document.getElementById('date');

//  name
    if(name.value.trim() === "")
    {
        setError(name,"name is requierd!")
        hasError = true;
    }else if(name.value.length < 3)
    {
        setError(name,"name is invalid!")
        hasError = true;
    }else{
        clearError(name);
    }
//  email
    if(email.value.trim() === "")
    {
        setError(email,"email is requierd!")
        hasError = true;
    }else if(!email.value.includes("@") || !email.value.includes(".com"))
    {
        setError(email,"Please enter a valid Email!");
        hasError = true;
    }
    else
    {
        clearError(email);
    }
//  persons
    if(persons.value.trim() === "")
    {
        setError(persons,"number is requiered!")
    }else if(persons.value.length === 0)
    {
        setError(persons,"invalid!")
        hasError = true;
    }else{
        clearError(persons);
    }
// date
 if(date.value.trim() === "")
    {
        setError(date,"date is requierd!")
        hasError = true;
    }else{
        clearError(date);
    }
//  time
 if(time.value.trim() === "")
    {
        setError(time,"please enter a clear time")
        hasError = true;
    }else{
        clearError(time);
    }
//  submit
    let submitbtn = document.querySelector(".btn-submit");
    if(hasError)
    {
        submitbtn.classList.add("error");
    }
    else  
    {
        submitbtn.classList.remove("error");
        alert("Booking complete. Coffee’s waiting ☕")
        form.reset();
    } 
   }


//    SET ERROR
function setError(input, message)
{
    let formControl = input.parentElement;
    let span  = formControl.querySelector("span");
    formControl.classList.add("error");
    span.innerText = message;
}
//    CLEAR ERROR
function clearError(input)
{
    let formControl = input.parentElement;
    let span  = formControl.querySelector("span");
    formControl.classList.remove("error");
    span.innerText = "";
}


 //Form In Contact Section End