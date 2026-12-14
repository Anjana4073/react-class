import { Component } from "react";
 class Mounting extends Component{
    constructor (props){
        super(props)
        this.state={
            count:0
        }
        console.log("constructor");
    }
    componentDidMount(){
        console.log("Component did Mount")
    }
    render(){
         console.log("render");
        return( 
        <h1>count{this.state.count}</h1>
        )
    }
 }
 export default Mounting;