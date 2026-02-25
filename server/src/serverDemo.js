const express = require('express')
const app = express()

const PORT = 3000

app.get('/movie/:name', (req, res) => {
    // count is called params
    const { name: MovieName } = req.params; // {name: 'hello'}
    // console.log(req.headers);
    // const movieName = req.params.name;
    return res.send({ MovieName })
})

app.get('/users', (req, res) => {
    const { limit, pageNo = 1 } = req.query;
    console.log(req.query);
    console.log(limit, pageNo);
    // userModel.find({}, { limit, offset: pageNo })
    return res.send({ message: "Mango" })
})


app.get('/mve/:name', (req, res) => {
    // count is called params
    const { name: MovieName } = req.params; // {name: 'hello'}
    console.log(MovieName);
    if (["GabbarSingh", "AttarinitikiDharedi", "Jalsa", "Kushi", "OG", "Bhadri"].includes(MovieName)) {
        res.send({message : "Its a PowerStar Movie"}) 
        return   
    }
    // console.log(req.headers);
    // const movieName = req.params.name;
    return res.send({ MovieName })
})

// https://localhost:3000/users?limit=1000&pageNo=2

const startServer = () => {

    app.listen(PORT, (err) => {
        if (err) {
            console.log(`server failed to start: ${err}`);
            return
        }
        console.log(`Server listening at port ${PORT}`);
    })

}

startServer()