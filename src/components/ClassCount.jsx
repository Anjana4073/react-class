import { Component } from "react";
 class ClassCount extends Component{
    // functions are write between the class and render..and the user interface are written insude the return
    constructor(props){ //to set a initial value
        super(props);//this function is used to call the parent fun that pass data from parent
        this.state={ //state mention the own data of a component
            count:0
        }
    }
    increment=()=>{
        this.setState({count:this.state.count +1})
    }
    decrement=()=>{
        this.setState({count:this.state.count -1})
    }

    reset=()=>{
        this.setState({count:0})
    }
    render(){
        return <div>
            <h1>Counter App</h1>
            <p>Count:{this.state.count}</p>
            <button onClick={this.increment}>Add</button>
            <button onClick={this.decrement}>substract</button>
            <button onClick={this.reset}>Reset</button>
        </div>
    }
 }
 export default ClassCount;