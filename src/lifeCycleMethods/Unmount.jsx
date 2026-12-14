import { Component } from "react";
class Unmount extends Component{
  componentWillUnmount(){
    console.log("component will ummount")
  }
  render(){
    return (
        <>
        <h1>Unmounting</h1></>
    )
  }
}
export default Unmount;