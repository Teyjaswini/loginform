const cl = console.log;

const loginForm = document.getElementById('loginForm')
const emailControl = document.getElementById('email')
const passwordControl = document.getElementById('password')

function login(email,password){
    setTimeout(() => {
        if(email === 'maydoe@gmail.com' && password === '27eydbjwc'){
            cl('Login Successfully!!!')
            redirectToDashBoard()
            Swal.fire({
                title : 'Login Successfully!!!',
                timer : 3000,
                icon : 'success'
            })
        }else{
            Swal.fire({
                title : 'Invalid Email or Password',
                timer : 3000,
                icon : 'error'
            })
        }
    })
}

function redirectToDashBoard(){
    cl('DashBoard Loaded')
}


function onLogin(eve){
    eve.preventDefault();
    let loginCredi = {
        email : emailControl.value,
        password : passwordControl.value
    }
    login(loginCredi.email, loginCredi.password)

}

loginForm.addEventListener('submit', onLogin)