var username = document.getElementById("username");
var email = document.getElementById("email");
var password = document.getElementById("password");
var password2 = document.getElementById("password2");
var form = document.getElementById("form");

var errorMsg = document.getElementsByClassName("error");
var successIcon = document.getElementsByClassName("success-icon");
var failureIcon = document.getElementsByClassName("failure-icon");

var bukva = document.getElementById("letter");
var zaglavnaya = document.getElementById("capital");
var cifra = document.getElementById("number");
var dlina = document.getElementById("length");

password.onfocus = function() {
  document.getElementById("message").style.display = "block";
};

password.onblur = function() {
  document.getElementById("message").style.display = "none";
};

password.onkeyup = function() {
  var malenkie = /[a-zа-яё]/g;
  if (password.value.match(malenkie)) {
    bukva.classList.remove("invalid");
    bukva.classList.add("valid");
  } else {
    bukva.classList.remove("valid");
    bukva.classList.add("invalid");
  }

  var bolshie = /[A-ZА-ЯЁ]/g;
  if (password.value.match(bolshie)) {
    zaglavnaya.classList.remove("invalid");
    zaglavnaya.classList.add("valid");
  } else {
    zaglavnaya.classList.remove("valid");
    zaglavnaya.classList.add("invalid");
  }

  var chisla = /[0-9]/g;
  if (password.value.match(chisla)) {
    cifra.classList.remove("invalid");
    cifra.classList.add("valid");
  } else {
    cifra.classList.remove("valid");
    cifra.classList.add("invalid");
  }

  if (password.value.length >= 8) {
    dlina.classList.remove("invalid");
    dlina.classList.add("valid");
  } else {
    dlina.classList.remove("valid");
    dlina.classList.add("invalid");
  }
};

function engine(pole, serial, message) {
  if (pole.value.trim() === "") {
    errorMsg[serial].innerHTML = message;
    pole.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    pole.style.border = "2px solid green";
    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  var ok1 = engine(username, 0, "Имя пользователя не может быть пустым");
  var ok2 = engine(email, 1, "Почта не может быть пустой");
  var ok3 = engine(password, 2, "Пароль не может быть пустым");
  var ok4 = false;

  if (ok3) {
    var slozhnost = /^(?=.*[a-zа-яё])(?=.*[A-ZА-ЯЁ])(?=.*[0-9]).{8,}$/;
    if (!password.value.match(slozhnost)) {
      errorMsg[2].innerHTML = "Пароль слишком простой";
      password.style.border = "2px solid red";
      failureIcon[2].style.opacity = "1";
      successIcon[2].style.opacity = "0";
      ok3 = false;
    }
  }

  if (password2.value.trim() === "") {
    engine(password2, 3, "Подтвердите пароль");
  } else if (password.value !== password2.value) {
    errorMsg[3].innerHTML = "Пароли не совпадают";
    password2.style.border = "2px solid red";
    failureIcon[3].style.opacity = "1";
    successIcon[3].style.opacity = "0";
  } else {
    errorMsg[3].innerHTML = "";
    password2.style.border = "2px solid green";
    failureIcon[3].style.opacity = "0";
    successIcon[3].style.opacity = "1";
    ok4 = true;
  }

  if (ok1 && ok2 && ok3 && ok4) {
    localStorage.setItem("user_name", username.value);
    localStorage.setItem("user_email", email.value);
    localStorage.setItem("user_pass", password.value);
    window.location.href = "result.html";
  }
});

function sendMail() {
  var komu = email.value;
  var body = "Имя пользователя: " + username.value + ", Почта: " + email.value;
  window.location.href = "mailto:" + komu + "?subject=С Новым годом!&body=" + body;
}
