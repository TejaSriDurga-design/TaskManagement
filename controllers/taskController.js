
const Task = require('../models/Task');

// Get all tasks
// const getTasks = async (req, res,next) => {
//     try {

//         const tasks = await Task.find();
//         res.status(200).json(tasks);
//     } catch (error) {
//         next(error);
//     }

// };
const getTasks = async (req, res, next) => {
    try {

    const { status, priority, search, sort, page, limit } = req.query;
const filter = {};
       filter.user = req.user._id;

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }
       if(search){
          filter.title = {
        $regex: search,
        $options: "i"
    }
       }
       let sortOption = {};

if (sort === 'newest') {
    sortOption.createdAt = -1;
} else if (sort === 'oldest') {
    sortOption.createdAt = 1;
}

 const currentPage = Number(page) || 1;
const tasksPerPage = Number(limit) || 5;

const skip = (currentPage - 1) * tasksPerPage;

const tasks = await Task.find(filter)
    .sort(sortOption)
    .skip(skip)
    .limit(tasksPerPage);

        res.status(200).json(tasks);



    } catch (error) {
        next(error);
    }
};

// Get one task by ID
const getTaskById = async (req, res,next) => {
    try {
            const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// Create a task
const createTask = async (req, res,next) => {
    try {
      const newTask = await Task.create({
    ...req.body,
    user: req.user._id
});

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });
    } catch (error) {
        next(error);
    }
};

// Update a task
const updateTask = async (req, res,next) => {
    try {
        const updatedTask = await Task.findOneAndUpdate(
    {
        _id: req.params.id,
        user: req.user._id
    },
    req.body,
    { new: true, runValidators: true }
);

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });
    } catch (error) {
        next(error);
    }
};

// Delete a task
const deleteTask = async (req, res,next) => {
    try {
             const deletedTask = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
});
        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
const deleteAllTasks = async (req, res, next) => {
    try {
        await Task.deleteMany({});

        res.status(200).json({
            message: "All tasks deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    deleteAllTasks
};
