const registrationmodal = require('./registrationmodal')

const adduser = async (req, res) => {
  const { fullName, email, phone, department } = req.body
  try {
    const data = new registrationmodal({
      fullName,
      email,
      phone,
      department
    })
    await data.save()

    // ✅ send success + user
    res.status(200).send({
      success: true,
      message: 'User added successfully',
      user: data
    })
  } catch (error) {
    res.status(400).send({ success: false, error: error.message })
  }
}

const getuser = async (req, res) => {
  try {
    const data = await registrationmodal.find()
    res.status(200).send({ success: true, data })
  } catch (error) {
    res.status(400).send({ success: false, error: error.message })
  }
}

const updateuser = async (req, res) => {
  const { fullName, email, phone, department } = req.body
  try {
    const data = await registrationmodal.updateOne(
      { _id: req.params._id },
      { $set: { fullName, email, phone, department } }
    )

    if (data.modifiedCount > 0) {
      res.status(200).send({ success: true, message: 'User updated successfully' })
    } else {
      res.status(404).send({ success: false, message: 'User not found or not updated' })
    }
  } catch (error) {
    res.status(400).send({ success: false, error: error.message })
  }
}

const deleteuser = async (req, res) => {
  try {
    const data = await registrationmodal.deleteOne({ _id: req.params._id })

    if (data.deletedCount > 0) {
      res.status(200).send({ success: true, message: 'User deleted successfully' })
    } else {
      res.status(404).send({ success: false, message: 'User not found or not deleted' })
    }
  } catch (error) {
    console.error(error)
    res.status(400).send({ success: false, error: error.message })
  }
}

module.exports = { adduser, getuser, updateuser, deleteuser }
