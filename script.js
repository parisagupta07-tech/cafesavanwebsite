// booking form code

var form = document.getElementById("bookingForm");
var message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // stop page from reloading

  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  var people = document.getElementById("people").value;

  // check if anything is empty
  if (name == "" || phone == "" || date == "" || time == "" || people == "") {
    message.style.color = "red";
    message.innerHTML = "Please fill all the boxes!";
    return;
  }

  // check phone number is 10 digits
  if (phone.length != 10 || isNaN(phone)) {
    message.style.color = "red";
    message.innerHTML = "Please enter a correct 10 digit phone number.";
    return;
  }

  // show thank you message
  message.style.color = "green";
  message.innerHTML = "Thank you " + name + "! Your table for " + people +
    " is booked on " + date + " at " + time + ". See you soon! ☕";

  alert("Booking done! Thank you " + name);

  form.reset(); // clear the form
});
