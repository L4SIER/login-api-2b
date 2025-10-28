import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from "react-router-dom";
import './App.css'


function App() {
  return (
    <>
           
          <div className="log-box">
            <div className="log-container">
               <h1>
              Login
              </h1>
              <p>usuario:</p>
              <input 
                type="text" 
                placeholder="Digite seu usuario" 
              />
              <p>Senha:</p>
              <input 
                type="text" 
                placeholder="Digite sua senha" 
              />
              <p>
              <Link to="/Cadastro">não possui conta?</Link>
            </p>
            <input id='checagen' type="checkbox" name="opc1" value="opcao1" />
          <label for="opc1">manter conecatdo</label>
              <button>logar</button>
            </div>
          </div>  
    </>
  )
}
export default App;