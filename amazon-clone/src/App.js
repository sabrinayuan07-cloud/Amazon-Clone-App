import React from "react";
import './App.css';
import Header from "./Header";
import Home from "./Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    // BEM
    <Router>


            <div className="app">
                <Switch>

                <Header> </Header>
                <Home></Home>

                <Route path="/">
                    <Header> </Header>
                    <Home></Home>
                </Route>

                </Switch>
            
            </div>

    </Router>

  );
}

export default App;
