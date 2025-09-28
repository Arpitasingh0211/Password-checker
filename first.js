let password = document.querySelector("#password");
let submit = document.querySelector("#submit");
let message = document.querySelector(".message");
let message1 = document.querySelector("#message1");
let message2 = document.querySelector("#message2");
let message3 = document.querySelector("#message3");
let message4 = document.querySelector("#message4");
let fullname = document.querySelector("#username");
let email = document.querySelector("#email");
let confirmPassword = document.querySelector("#Confirmpassword");

let length = 0;

function CheckWeakPassword(){
    password.addEventListener("input", () => {
            let value = password.value;
            length = value.length;
            if(length === 0){
                message3.innerHTML = "";
            }
            else if(length < 8){
                message3.innerHTML = "You must write atleast 8 characters with some special characters";
                message3.style.color = "red";
                message3.classList.remove("paragraph");
                e.preventDefault();
            }
            else{
                if(/[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value)){
                    message3.innerHTML = "Strong password";
                    message3.style.color = "green";
                }
                else{
                    message3.innerHTML = "Weak password, add some special characters";
                    message3.style.color = "orange";
                }
            }
            message3.classList.remove("paragraph");
        })
    }

function checkSubmit(){
    submit.addEventListener("click", (e) => {
        let valuePass = password.value.trim();
        let valueName = fullname.value.trim();
        let valueEmail = email.value.trim();
        let valueConfirmPass = confirmPassword.value.trim();
        let allvalid = true;
        if(valueName === ""){
            message1.classList.remove("paragraph");
            message1.innerHTML = "Name is required";
            message1.style.color = "red";
            allvalid = false;
        }
        else{
            message1.innerHTML = "";
            message1.classList.add("paragraph");
        }
        if(valueEmail === ""){
            message2.classList.remove("paragraph");
            message2.innerHTML = "Email is required";
            message2.style.color = "red";
            allvalid = false;
        }
        else{
            message2.innerHTML = "";
            message2.classList.add("paragraph");
        }
        if(valuePass === ""){
            message3.classList.remove("paragraph");
            message3.innerHTML = "required";
            message3.style.color = "red";
            allvalid = false;
        }
        else{
            message3.innerHTML = "";
            message3.classList.add("paragraph");
        }
        if(valueConfirmPass === ""){
            message4.classList.remove("paragraph");
            message4.innerHTML = "required";
            message4.style.color = "red";
            allvalid = false;
        }
        else{
            if(valueConfirmPass === valuePass){
                message4.innerHTML = "";
                message4.classList.add("paragraph");
            }
            else{
                message4.classList.remove("paragraph");
                message4.innerHTML = "Password doesn't match";
                message4.style.color = "red";
                allvalid = false;
            }
        }
        if(allvalid === false){
            e.preventDefault();
        }
    });
}

CheckWeakPassword();
checkSubmit();

