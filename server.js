//clusters in node.js diye amra ekadhik server create korte pari, mane jodi amader system e 4 ta cpu thake tahole amra 4 ta cluster create korte pari, and ei cluster gulo parallelly request handle krbe, hence load balancing er kaj krbe primary cluster, and worker cluster gulo actual server hobe jekhane amra request handle krbo
//this is used jate amader akta server e same time e onk gulo request ashle from different client tkhn application jate akta server er upor pressure/load pre slow na hoye jae , j client er kache onk pore response ashche
//implements parallel processing than single thread processing, hence better performance and scalability

const express = require("express");
const app = express();
const cluster = require('cluster');
const os = require('os');

const numCpus=os.cpus().length; //to know how many cpus are there in our system

//jeta amader primary cluster hobe seta basically load balancing er kaj krbe, mane jeta amader server e request asbe seta ke distribute krbe among the worker cluster, and worker cluster gulo amader actual server hobe jekhane amra request handle krbo
if(cluster.isPrimary){
    //process.pid means je ei particular process er id ki
    console.log(`Primary ${process.pid} is running`);

    // amader joto gulo cpu ache toto obdhi loop krchi jatetoto gulo cluster banate pari 
    for(let i=0;i<numCpus;i++){
        //hence number of cpus = no of cluster(workers/servers) we can create
        cluster.fork(); //cluster.fork() method use kore amra notun cluster(server) create korte pari, and eta automatically amader system er cpu gulo ke utilize kore notun cluster create korbe
    }

    //so basically primary cluster er kache request ashar por jate akta server er upor pressure na pore hence request guloke remaining clusters ke direct kre dewa hy , jate parallelly request handle krte pare, hence load balancing er kaj krbe primary cluster
}
else{

    //and jodi amra j cluster ta sue krchi seta primary na hy then sei cluster/server take express diye start kriye dbo for request handling
    app.get("/", (req,res)=>{
        //prints the id of the current worker clusterthat is handling the request
        return res.json({message: `Hello from express server ${process.pid} 🚀`})
    })

    app.listen(8000,()=>console.log("Server is running on port 8000"));
}