const {body} = require ('express-validator');

const createUserValidator = [
  body("firstName", "First name is required and a string").notEmpty().isString().isLength({max: 100}).trim(),
  body("lastName", "Last name is a string").optional().isString().isLength({max: 100}).trim(),
  body("email", "Valid email is required and must be a valid email").notEmpty().isEmail().isLength({max: 200}).trim(),
  body("password", "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character!").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/).notEmpty().isLength({min: 10}),
]; 

module.exports = createUserValidator;