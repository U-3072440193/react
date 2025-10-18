
import React from 'react';
/* import Form from './Form'
import Range from './Range' */
/* import Posts from './Posts' */
import Test from './test';
import User  from './User';

class App extends React.Component {
  state = {
    show: true

  }
  componentDidMount(){
    console.log('comp did mount');
    
  };
  render() {
    let {posts} = this.state;
    return (
      <div >
        <button onClick={()=>this.setState({show:!this.state.show})} >eeeeee</button>
        {this.state.show ? <User/> : null}
        <Test/>
             {/*  */}
       {/*  <Form />
        <Range /> */}
      </div>
    );
  }
}

export default App;