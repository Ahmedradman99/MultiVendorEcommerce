import express from 'express';
import cors from 'cors';



const app = express();
app.use(cors({
origin:["http://localhost:3000"] ,
allowedHeaders:["Authorization", "Content-Type"],
credentials: true
  })
);

app.get('/', (req, res) => {
    res.send({ 'message': 'Hello from API' });
});



app.listen(port, host, () => {
    console.log(`[ ready ] http://${host}:${port}`);
});

