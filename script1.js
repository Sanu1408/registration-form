
document.getElementById("regForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const course = document.getElementById("course").value;
    const address = document.getElementById("address").value;

    document.getElementById("details").innerHTML = `
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Date of Birth:</b> ${dob}</p>
        <p><b>Gender:</b> ${gender}</p>
        <p><b>Course:</b> ${course}</p>
        <p><b>Address:</b> ${address}</p>
    `;

    document.getElementById("regForm").style.display = "none";
    document.getElementById("result").hidden = false;

});
