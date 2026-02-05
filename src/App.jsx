import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import styled from "styled-components"
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

const Page = styled.div`
  min-height: 50vh;
  background-color: #aecae7;
  padding: 40px;
  font-family: Arial, sans-serif;
  color:black;
`;
const Page1 = styled.div`
  min-height: 50vh;
  background-color: #f5daf4;
  padding: 40px;
  font-family: Arial, sans-serif;
  color:black;
`;
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
       <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>


      <Page>
        <h1>This is a styled component Page - for div with special styles</h1>
      </Page>

      <br></br>


                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      <Page1>
        <h1>This is a styled component Page1 - for div with special styles</h1>
      </Page1>
       
       



    </>
  )
}

export default App