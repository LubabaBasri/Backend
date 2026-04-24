const getAllProducts = (req, res) => {
    res.status(200).json({
        success: true,
        data: [
            { id: 1, name: 'Laptop', price: 999 },
            { id: 2, name: 'Phone', price: 499 },
        ]
    });
};

const createProduct = (req, res) => {
    const { name, price } = req.body;
    res.status(201).json({
        success: true,
        message: 'Product created!',
        data: { id: 3, name, price }
    });
};

module.exports = { getAllProducts, createProduct };