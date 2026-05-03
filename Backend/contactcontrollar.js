const Contact = require('./contactmodal');

// Add user/contact message
const addUser = async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const data = new Contact({ name, email, message });
        await data.save();
        res.status(201).send({ message: '✅ User added successfully!' });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

// Get all contact messages
const getUser = async (req, res) => {
    try {
        const data = await Contact.find();
        res.status(200).send({ data });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

// Delete contact by ID
const deleteUser = async (req, res) => {
    try {
        const result = await Contact.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).send({ message: "❌ User not found" });
        }

        res.status(200).send({ message: "✅ User deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(400).send({ error: error.message });
    }
};

module.exports = { addUser, getUser, deleteUser };
