const getAllUsers = (req, res) => {
    res.status(200).json({
        success: true,
        data: [
            { id: 1, name: 'Ali', email: 'ali@gmail.com' },
            { id: 2, name: 'Sara', email: 'sara@gmail.com' },
        ]
    });
};

const getUserById = (req, res) => {
    const { id } = req.params;
    res.status(200).json({
        success: true,
        data: { id: Number(id), name: 'Ali', email: 'ali@gmail.com' }
    });
};

const createUser = (req, res) => {
    const { name, email } = req.body;
    res.status(201).json({
        success: true,
        message: 'User created!',
        data: { id: 3, name, email }
    });
};

module.exports = { getAllUsers, getUserById, createUser };