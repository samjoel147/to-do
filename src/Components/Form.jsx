import React, { useEffect, useState } from "react";
import "./Form.css";
import { toast, ToastContainer } from "react-toastify";

const Form = () => {
  const [item, setItem] = useState("");
  const [todo, setTodo] = useState([]);

  function handleType(e) {
    
    setItem(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if(item == ''){
        toast.error("Enter a value")
        return
    }
    if(todo.length===10){
        toast.error("Size limit reached")
        return
    }

    setTodo([
      ...todo,
      {
        title: item,
        completed: false,
      },
    ]);

    setItem("");
  }

  function logs() {
    if (todo.length > 0) {
      toast.info(`${todo.length} items added`);
    }
  }

  useEffect(() => {
    logs();
  }, [todo]);

  function dltask(i){
      const ntodo= todo.filter((t,ind)=> ind != i);
      toast.info("Task deleted")
      setTodo(ntodo);

  }
  function comp(i){
    const newtodo= todo.map((t,ind)=>{
        if(ind==i){
            t.completed=true;
            toast.success("Task completed")
        }
        return t
    })
    setTodo(newtodo)
  }
  
  

  return (
    <>
      <ToastContainer autoClose={1000} position="top-right" />
        <h1>My Tasks</h1><br />

      <section className="ab">
        <form onSubmit={handleSubmit} className="enter">
          <input type="text" value={item} onChange={handleType} className="bar"/>
          <button type="submit" className="bt1">
            <i class="fa-regular fa-paper-plane"></i>          
            </button>
        </form>


        <ul className="lists">
        {todo.map((t, i) => (
        <li key={i} className="todo-item">
      ``
      <div className="todo-left">
        {t.completed ? (
          <p><strike>{t.title}</strike></p>
        ) : (
          <p>{t.title}</p>
        )}

        <button className="icon-btn" onClick={() => comp(i)}>
          <i className="fa-solid fa-check"></i>
        </button>
      </div>

      <button className="icon-btn delete" onClick={() => dltask(i)}>
        <i className="fa-solid fa-trash"></i>
      </button>

    </li>
  ))}
</ul>

      </section>
    </>
  );
};

export default Form;
