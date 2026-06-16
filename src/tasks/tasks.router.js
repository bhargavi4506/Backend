const express = require("express");
const {body, validationResult} = require("express-validator");
const tasksController = require("./tasks.controller.js");
const { StatusCodes } = require("http-status-codes");
const tasksRouter = express.Router();
const createTaskValidator = require("./validators/createTask.validator.js");
const getTasksValidator = require("./validators/getTasks.validator.js");
const updateTaskValidator = require("./validators/updateTask.validator.js");
const deleteTaskValidator = require("./validators/deleteTask.validator.js");
const authenticateToken =  require("../middleware/authenticateToken.middleware.js");


/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 * /tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: The number of tasks needed in a single response.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: The page number of the tasks response.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           default: 'asc'
 *           enum: [asc, desc]
 *         description: Order of tasks ('asc' or 'desc').
 *     responses:
 *       200:
 *         description: A list of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *       401:
 *         description: Not Authorized error
 *         content:
 *           application/json:
 *             example:
 *               error:
 *                 message: "You are not Authorized to perform this request"
 *       403:
 *         description: Forbidden
 *         content:
 *           application/json:
 *             example:
 *               error:
 *                 message: "Your token is either expired or invalid."
 */

tasksRouter.get("/tasks", [getTasksValidator, authenticateToken],(req, res) => {
  const result =  validationResult(req);
  if (result.isEmpty()) {
    return tasksController.handleGetTasks(req, res);
  } else{
    res.status(StatusCodes.BAD_REQUEST).json(result.array());
  }
});
tasksRouter.post("/tasks", [createTaskValidator,authenticateToken],(req, res, ) => {
    const result =  validationResult(req);
    if (result.isEmpty()) {
      return tasksController.handlePostTasks(req, res);
    } else{
      res.status(StatusCodes.BAD_REQUEST).json(result.array());
    }
  }
);

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 * /tasks:
 *   post:
 *     summary: Create a new Task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       201:
 *         description: Task Created successfully
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 201
 *               message: Created
 *               data:    
 *                 _id: 695279025621be6ae5f3bc42
 *                 title: Create a new video
 *                 description: A video about fullstack web development
 *                 status: todo
 *                 priority: normal
 *                 dueDate: 2025-01-01T12:00:00Z
 *       401:
 *         description: Not Authorized error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 401
 *               message: Unauthorised
 *               error:    
 *                 message: You are not authorised to perform this request 
 *       403:
 *         description: Forbidden error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 403
 *               message: Forbidden
 *               error:    
 *                 message:  Please login again, invalid taken.
 */

tasksRouter.patch("/tasks", [updateTaskValidator,authenticateToken],(req, res) => {
  const result =  validationResult(req);
  if (result.isEmpty()) {
    return tasksController.handlePatchTasks(req, res);
  } else{
    res.status(StatusCodes.BAD_REQUEST).json(result.array());
  } 
});

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 * /tasks:
 *   patch:
 *     summary: Update a Task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdate'
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 200
 *               message: OK
 *               data:    
 *                 _id: 695279025621be6ae5f3bc42
 *                 title: Create a new video
 *                 description: A video about fullstack web development
 *                 status: todo
 *                 priority: normal
 *                 dueDate: 2025-01-01T12:00:00Z
 *       401:
 *         description: Not Authorized error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 401
 *               message: Unauthorised
 *               error:    
 *                 message: You are not authorised to perform this request 
 *       403:
 *         description: Forbidden error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 403
 *               message: Forbidden
 *               error:    
 *                 message:  Please login again, invalid taken.
 */


tasksRouter.delete("/tasks", [deleteTaskValidator,authenticateToken], (req, res) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return tasksController.handleDeleteTasks(req, res);
  } else{
    res.status(StatusCodes.BAD_REQUEST).json(result.array());
  }
});


/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 * /tasks:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskDelete'
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 200
 *               message: OK
 *               data:    
 *                 _id: 695279025621be6ae5f3bc42
 *                 title: Create a new video
 *                 description: A video about fullstack web development
 *                 status: todo
 *                 priority: normal
 *                 dueDate: 2025-01-01T12:00:00Z
 *       401:
 *         description: Not Authorized error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 401
 *               message: Unauthorised
 *               error:    
 *                 message: You are not authorised to perform this request 
 *       403:
 *         description: Forbidden error
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               statusCode: 403
 *               message: Forbidden
 *               error:    
 *                 message:  Please login again, invalid taken.
 */

module.exports = tasksRouter;