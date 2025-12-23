const express = require('express') 

const app = express() 

app.get('/',function(request,response){
    console.log(__dirname)
    response.sendFile(__dirname + '/views/homepage.html')
 
})

app.get('/about',function(request,response){
    console.log(__dirname)
    response.sendFile(__dirname + '/views/about.html')
 
})

app.get('/test',function(request,response){
    console.log(__dirname)
    response.sendFile(__dirname + '/views/test.html')
 
})

app.use(express.static('public'));

app.listen(3000,function(){console.log("Server is running well")})