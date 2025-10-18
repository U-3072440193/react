import React from "react";

class Test extends React.Component{
constructor(props){
    console.clear();
    super(props);
    console.log("jjjjj");
    this.state = { s1:0}
}

    buttonHandler = () => {
        console.log("ggg");
        let val = this.state.s1;
        val++;
        this.setState({s1:val});
        
    }

    render(){
        return (
            <><div>
                 <button onClick={this.buttonHandler}>push</button>
            </div>
            <div>
                {this.state.s1}
            </div>
           
            </>
        )
        
    }
}
export default Test;