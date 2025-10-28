import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './cadastro.css'
import { Link } from "react-router-dom";


function Cadastro() {
  return (
    <>
      <body>
      <div className="cad-box"><header>
        <h1>
        cadastro
        </h1>
        </header>
        <div className="cad-container">
          <p>nome:</p>
          <input
          type="text" 
          placeholder="Digite seu nome" 
          />
          <p>senha:</p>
          <input 
          type="text"
          placeholder="Digite sua senha" 
          />
          <p>CPF:</p>
          <input 
          type="text"
          placeholder="Digite seu CPF" 
          />
          <p>usuario:</p>
          <input 
          type="text"
          placeholder="Digite sua usuario" 
          />
          <p>data:</p>
          <input id='date'type='date'
          />
          <p><Link to="/">Já possui?</Link></p>
          <button>cadastrar</button>
          </div>
        </div>
      </body>
    </>
  )
}

export default Cadastro;