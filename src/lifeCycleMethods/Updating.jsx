import { Component } from "react";
class Updating extends Component {
    constructor(props) {
        super(props)
        this.state = {
            count: 0
        }
        console.log("constructor");
    }
    componentDidUpdate() {
        console.log("Component did update")
    }
    render() {
        console.log("render");
        return (
            <>
            <h1>count{this.state.count}</h1>

                <button onClick={()=>this.setState({count:this.state.count +1})}>Add</button>
                
            </>

        )
    }
}
export default Updating;
