const express= require("express")
const app = express();
 app.use(express.json());

const todo=[{
        title: "javascript",
        description: 'Learn JavaScript basics'
    },
   {
        title: "python",
        description: 'Learn Python basics'
    },{
        title: "css",
        description: 'Learn css basics'
    },{
        title: "html",
        description: 'Learn html basics'
    }
]

app.get("/todo",(req, res) => {
res.json(todo);
})

app.post("/todo",(req,res)=>{
    const newtodo= req.body;
    todo.push(newtodo);
    res.status(201).json(newtodo)
})

app.put("/todo/:index",(req,res)=>{
    const index= req.params.index;
    const updatedtodo= req.body;
    if(index<0 || index>= todo.length){
        return res.status(404).json({error:"todo not found"})
    }else{
        todo[index]=updatedtodo;
        res.json({message:"todo updated successfully"})
    }
})

app.delete("/todo/:index",(req,res)=>{
    const index= req.params.index;
    const deletetodo= req.body;
    if(index<0 || index>= todo.length){
        return res.status(404).json({error:"todo was not deleted"})
    }else{
        todo[index]=deletetodo;
        res.json({message:"todo deleted successfully"})
    }
})




app.listen(4000,()=>{
    console.log(`server is runnig on port ${4000}`)
})