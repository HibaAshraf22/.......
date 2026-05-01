// logic one

function checkResult(mark1, mark2) {

  if (isNaN(mark1) || isNaN(mark2)) {
    return "Error: Marks must be numeric";
  }

  if (mark1 < 0 || mark1 > 100 || mark2 < 0 || mark2 > 100) {
    return "Error: Marks must be between 0 and 100";
  }

  if (mark1 < 40 || mark2 < 40) {
    return "Fail";
  }

  var avg = (mark1 + mark2) / 2;
  var grade = "";

  if (avg >= 75) {
    grade = "Excellent";
  } else if (avg >= 60) {
    grade = "Good";
  } else if (avg >= 50) {
    grade = "Pass";
  } else {
    grade = "Fail";
  }

  if (mark1 > 85 && mark2 > 85) {
    return grade + " - Outstanding Performance";
  }

  return grade;
}

// CALL
alert(checkResult(80, 90));

// logic two

function loginSystem(username, password, attempts) {

  var correctUsername = "admin";
  var correctPassword = "1234";

  if (username !== correctUsername) {
    return "Access Denied: Incorrect Username";
  }

  if (password !== correctPassword) {
    if (attempts > 2) {
      return "Too many attempts";
    }
    return "Incorrect Password";
  }

  if (attempts === 1) {
    return "Login Successful – Welcome Back";
  }

  return "Login Successful";
}

// CALL
alert(loginSystem("admin", "1234", 1));

// logic three

function billingSystem(productName) {

  var products = {
    "laptop": 60000,
    "mobile": 25000,
    "headphones": 3000,
    "keyboard": 1500
  };

  if (!products.hasOwnProperty(productName)) {
    return "Product not available";
  }

  var price = products[productName];
  var total = price;
  var discount = 0;
  var message = "";

  if (price > 4000) {
    message = "Premium Product Selected. ";
  }

  if (total > 5000) {
    discount = total * 0.15;
  } else if (total > 3000) {
    discount = total * 0.10;
  }

  var finalAmount = total - discount;

  return message + "Final Bill: " + finalAmount;
}

// CALL
alert(billingSystem("laptop"));