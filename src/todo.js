const express = require("express")
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const todoSchema = new mongoose.Schema({
    title: String,
    desc: String,
})
const Todo = mongoose.model('Todo', todoSchema);

app.get("/todo", async (req, res) => {
    const todos = await Todo.find();
    res.json({ todos })
})
app.get("/todo/:id", async (req, res) => {
    const id = req.params.id
    const todos = await Todo.find({ _id: id });
    res.json({ todos })
})
app.post("/todo", async (req, res) => {
    const newtodo = req.body;
    const addTodo = new Todo({ title: newtodo.title, desc: newtodo.description })
    await addTodo.save()
    res.json(newtodo)
})

app.put("/todo/:id", async(req, res) => {
    const id = req.params.id;
    const body = req.body
    const todo = await Todo.find({_id:id})
    if(todo.length < 0)
    {
        res.status(404).json({message:"Todo not found"})
    }
    else{
        const result = await Todo.findByIdAndUpdate(id,{title:body.title,desc:body.desc})
        res.status(201).json({message:"todo updated",result})
    }
})

app.delete("/todo/:id", async(req, res) => {
    const id = req.params.id;
    const result = await Todo.findByIdAndDelete(id)
    if(result)
    {
        res.json({message:"Todo Deleted successfully"})
    }else
    {
        res.json({message:"Todo not found"})
    }
})

mongoose.connect("mongodb+srv://sachinrv19:PvNCWOTzbIDyOi7h@cluster0.1qoem00.mongodb.net/todo").then((d) => console.log("DB connected"))
app.listen(4000, () => {
    console.log(`Server is running on port 4000`);
    console.log('Local:  http://localhost:4000');
});