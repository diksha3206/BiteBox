function login() {
    let email=document.getElementById("email").value;
    let email=document.getElementById("").value;

    let error = document.getElementById("error");

    if(email==="admin@1234" && password==="1234") {
        localStorage.setitem("isloggedIn", "true");
        localStorage.setitem("user",email);
        
        window.location.href="index.html";
    } else {
        error.innertext="invalid credentials";
    }

}

function togglepassword() {
    let passwordIp = document.getElementById('password');
    if(passwordIp.type == 'password') {
        passwordIp.type = 'text';
    } else {
        passwordIp.type = 'password';
    }
}