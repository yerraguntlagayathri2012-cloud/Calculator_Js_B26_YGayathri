//Calculator code using Javascript

var textbox = document.getElementById("textareaCal");
const button = document.querySelector("button");

//To append the clicked item to the textarea
function appendToDisplay(input) {
  try {
    const textbox = document.getElementById("textareaCal");
    textbox.value += input;
  } catch {
    alert("Enter the value properly");
  }
}
//"C" Clear the textbox
function Cleartextbox() {
  var textbox = document.getElementById("textareaCal");
  textbox.value = "";
}

//"=" Final result
function Result() {
  var P = document.getElementById("textareaCal").value;

  try {
    if (P.value != "" && P.value != "0" && P.value != 0) {
      var P = document.getElementById("textareaCal").value;
      var Q = eval(P);
      document.getElementById("textareaCal").value = Q;
    } else {
      alert("Enter the value properly");
    }
  } catch {
    alert("Plese enter proper values");
    document.getElementById("textareaCal").value = 0;
  }
}
