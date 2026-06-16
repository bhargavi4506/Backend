const express = require("express");
const usersController = require("./users.controller.js");
const createUserValidator = require("./validators/createUsers.validator.js");
const {StatusCodes} = require("http-status-codes");
const{validationResult} = require("express-validator");

const usersRouter = express.Router();

/**
 * @swagger
 * 
 * /users/create:
 *   post:
 *     summary: Create a new Task
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User Created successfully
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 201
 *               message: Created
 *               data:    
 *                 _id: 695279025621be6ae5f3bc42
 *                 firstName: Bhargavi
 *                 lastName: Odnala
 *                 email: honey@gmail.com
 */

usersRouter.post("/create", createUserValidator, (req, res) => {
  const result = validationResult(req);
    if (result.isEmpty()) {
      return usersController.handleCreateUser(req, res);
    } else{
      res.status(StatusCodes.BAD_REQUEST).json(result.array());
    }
});

module.exports = usersRouter;