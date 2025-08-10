import React from 'react'
import AcceptedTask from './AcceptedTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'

const TaskList = (props) => {

  return (
   <>
      {
         props.data.tasks.map((elem, idx)=>{
          if(elem.active){
          return  <AcceptedTask Accept={props.Accept} Failed={props.Failed} Completed={props.Completed}  setAct={props.setAct} setComp={props.setComp} setFail={props.setFail}  loader={props.loader} emp={props.data.firstname} key={idx} data={elem}/>
          }
          if(elem.new_task){
           return  <NewTask Accept={props.Accept} New_task={props.New_task}  Failed={props.Failed} Completed={props.Completed} setAct={props.setAct} setComp={props.setComp} setNewT={props.setNewT} setFail={props.setFail} loader={props.loader} emp={props.data.firstname} key={idx} data={elem}/>
          }
          if(elem.completed){
            return  <CompletedTask Completed={props.Completed} emp={props.data.firstname} key={idx} data={elem}/>
          }
          if(elem.failed){
           return <FailedTask Failed={props.Failed} emp={props.data.firstname} key={idx} data={elem}/>
          }
         })
      }
        </>
  )
}

export default TaskList