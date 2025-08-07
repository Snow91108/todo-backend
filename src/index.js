const express = require('express');
const app = express();
app.use(express.json());
const fruits = []
app.get('/fruits', (req, res) => {
  res.json(fruits); 
})
app.post("/fruits",(req, res) => {
  const fruit = req.body;   
  fruits.push(fruit.fruit);
  res.status(201).json(fruit);
})
app.patch("/fruits/:index", (req, res) => {
  const index = req.params.index;   
  const fruit = req.body.fruit;
  if (index < 0 || index >= fruits.length) {
    return res.status(404).json({ error: 'Fruit not found' });
  }    
  else{
    fruits[index] = fruit;
    res.json({ message: 'Fruit updated successfully' });
  }
})
app.delete("/fruits/:index", (req, res) => {
  const index = req.params.index;   
    if (index < 0 || index >= fruits.length) {
        return res.status(404).json({ error: 'Fruit not found' });
    }    
    else{
        fruits.splice(index, 1);
        res.json({ message: 'Fruit deleted successfully' });
    }
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});