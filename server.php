<?php
session_start();

// initializing variables
$username = "";
$email    = "";
$errors = array(); 

// connect to the database
$db = mysqli_connect('localhost', 'root', '', 'registration');
if (!$db) {
  http_response_code(500);
  die("Database connection failed.");
}

// REGISTER USER
if (isset($_POST['reg_user'])) {
  // receive all input values from the form
  $username = trim($_POST['username'] ?? '');
  $email = trim($_POST['email'] ?? '');
  $password_1 = $_POST['password_1'] ?? '';
  $password_2 = $_POST['password_2'] ?? '';

  // form validation: ensure that the form is correctly filled ...
  // by adding (array_push()) corresponding error unto $errors array
  if (empty($username)) { array_push($errors, "Username is required"); }
  if (empty($email)) { array_push($errors, "Email is required"); }
  if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    array_push($errors, "Email is invalid");
  }
  if (empty($password_1)) { array_push($errors, "Password is required"); }
  if ($password_1 != $password_2) {
        array_push($errors, "The two passwords do not match");
  }

  // first check the database to make sure 
  // a user does not already exist with the same username and/or email
  $stmt = mysqli_prepare($db, "SELECT username, email FROM users WHERE username = ? OR email = ? LIMIT 1");
  mysqli_stmt_bind_param($stmt, "ss", $username, $email);
  mysqli_stmt_execute($stmt);
  mysqli_stmt_bind_result($stmt, $existing_username, $existing_email);

  if (mysqli_stmt_fetch($stmt)) {
    if ($existing_username === $username) {
      array_push($errors, "Username already exists");
    }
    if ($existing_email === $email) {
      array_push($errors, "email already exists");
    }
  }
  mysqli_stmt_close($stmt);

  // Finally, register user if there are no errors in the form
  if (count($errors) == 0) {
        $password = password_hash($password_1, PASSWORD_DEFAULT);
        $stmt = mysqli_prepare($db, "INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        mysqli_stmt_bind_param($stmt, "sss", $username, $email, $password);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_close($stmt);
        $_SESSION['username'] = $username;
        $_SESSION['success'] = "You are now logged in";
        header('location: index.php');
        exit;
  }
}

// ... 
// ... 

// LOGIN USER
if (isset($_POST['login_user'])) {
  $username = trim($_POST['username'] ?? '');
  $password = $_POST['password'] ?? '';

  if (empty($username)) {
        array_push($errors, "Username is required");
  }
  if (empty($password)) {
        array_push($errors, "Password is required");
  }

  if (count($errors) == 0) {
        $stmt = mysqli_prepare($db, "SELECT password FROM users WHERE username = ? LIMIT 1");
        mysqli_stmt_bind_param($stmt, "s", $username);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_bind_result($stmt, $stored_password);
        $authenticated = mysqli_stmt_fetch($stmt);
        mysqli_stmt_close($stmt);

        $valid_password = $authenticated &&
          (password_verify($password, $stored_password) ||
           hash_equals($stored_password, md5($password)));

        if ($valid_password) {
          $_SESSION['username'] = $username;
          $_SESSION['success'] = "You are now logged in";
          header('location: index.php');
          exit;
        }else {
                array_push($errors, "Wrong username/password combination");
        }
  }
}

?>