function sendMail(){
    let parms = {
        firstname : document.getElementById("firstName").value,
        lastname : document.getElementById("lastName").value,
        email : document.getElementById("email").value,
        number : document.getElementById("number").value,
        message : document.getElementById("message").value,
    }

    emailjs.send("service_fossjac","template_olkg1ea",parms).then(alert("Email Sent!!!"))
}