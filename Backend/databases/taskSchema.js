const mongoose = require("mongoose")

mongoose.connect(`mongodb://127.0.0.1:27017/todoApp`)

const taskSchema = mongoose.Schema({
  title: {
    type: String,
    require: true
  },
  description: {
    type: String,
    require: true
  }
})

module.exports = mongoose.model("task",taskSchema);