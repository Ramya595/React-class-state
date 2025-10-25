import React from 'react';
import logo from './logo.svg';
import './App.css';

class Switch extends React.Component {

  constructor(props) {
    super(props);
    this.state={
      current:props.values
    }
  }

  updateSwitch(){
    if(this.state.current=="ON"){
      this.state.current="OFF";
    }
    else {
      this.state.current="ON"
    }
    this.setState({current:this.state.current})
  }

  render() {
    return <div onClick={()=>{this.updateSwitch()}}>
      Switch state:{this.state.current}
    </div>
  }
}

class Counter extends React.Component {
  constructor(){
    super();
    this.state={
      count:200
    }
  }
  increment(){
    this.setState({count:this.state.count+1});
  }
  
  render(){
    return <div>
      <button onClick={()=>this.increment()}>+</button>
      <label htmlFor="">Counter Value:{this.state.count}</label>
      <button onClick={()=>this.setState({count:this.state.count-1})}>-</button>

    </div>
  }
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <Switch values="ON"/>
      <Switch values="OFF"/>
      <Switch values="ON"/>

      <Counter />


    </div>
  );
}

export default App;

 
