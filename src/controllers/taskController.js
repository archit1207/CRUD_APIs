const tasks = require("../data/tasks");

exports.getTasks = (req,res)=>{
    res.json(tasks);
};

exports.getTaskById = (req,res)=>{

    const id = Number(req.params.id);

    const task = tasks.find(
        task => task.id === id
    );

    if(!task){
        return res.status(404).json({
            error:`Task ${id} not found`
        });
    }

    res.json(task);
};

exports.createTask = (req,res)=>{

    const {title}=req.body;

    if(!title || title.trim()===""){
        return res.status(400).json({
            error:"Title is required"
        });
    }

    const newTask={
        id:tasks.length+1,
        title,
        done:false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

exports.updateTask=(req,res)=>{

    const id=Number(req.params.id);

    const task=tasks.find(
        task=>task.id===id
    );

    if(!task){
        return res.status(404).json({
            error:`Task ${id} not found`
        });
    }

    const {title,done}=req.body;

    if(title!==undefined)
        task.title=title;

    if(done!==undefined)
        task.done=done;

    res.json(task);

};

exports.deleteTask=(req,res)=>{

    const id=Number(req.params.id);


    const index=tasks.findIndex(
        task=>task.id===id
    );

    if(index===-1){
        return res.status(404).json({
            error:`Task ${id} not found`
        });
    }

    tasks.splice(index,1);

    res.status(204).send();

};