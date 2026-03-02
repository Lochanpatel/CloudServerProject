// store state of all servers
let servers = {
    1:true,
    2:true,
    3:true,
    4:true
};

function updateUsage(){
    for(let i=1;i<=4;i++){
        if(!servers[i]) continue;

        let cpu = Math.floor(Math.random()*80)+10;
        let ram = Math.floor(Math.random()*70)+20;

        document.getElementById("cpu"+i).innerText = cpu+"%";
        document.getElementById("ram"+i).innerText = ram+"%";
    }
}

// update every 2 sec
setInterval(updateUsage,2000);


function startServer(id){
    servers[id]=true;

    let status=document.getElementById("status"+id);
    status.innerText="Running";
    status.className="running";
}

function stopServer(id){
    servers[id]=false;

    let status=document.getElementById("status"+id);
    status.innerText="Stopped";
    status.className="stopped";

    document.getElementById("cpu"+id).innerText="0%";
    document.getElementById("ram"+id).innerText="0%";
}