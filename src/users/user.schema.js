const {Schema, model} = require('mongoose');

const userSchema = new Schema({
  firstName:{
    type: String,
    required: [true , 'First name is required'],
    trim: true,
    maxlength: [50, 'First name must be less than 50 characters'],
  },
  lastName:{
    type: String,
    required: false,
    trim: true,
    maxlength: [50, 'Last name must be less than 50 characters'],
  },
  email:{
    type: String,
    required: [true , 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    validator:{
      validator: function(v){
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
      },
      message: () => `Please enter a valid email!`,
    },
  },
  password:{
    type: String,
    required: [true , 'Password is required'], 
  },
});

const User = model('User', userSchema);

module.exports = User;


/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - firstName
 *         - email
 *         - password
 *       properties:
 *         firstName:
 *           type: string
 *           description: The first name of the user
 *           maxLength: 100
 *         lastName:
 *           type: string
 *           description: The last name of the user
 *           maxLength: 500
 *         email:
 *           type: string
 *           description: A valid email address
 *         password:
 *           type: string
 *           description: Must contain 8 characters and also a number, a capital letter and a special character
 *       example:
 *         firstName: Bhargavi
 *         lastName: Odnala
 *         email: honey@gmail.com
 *         password: Bhargavi@123
 *  */
