import { useState } from 'react'
import './App.css'
import { Header } from './page/Header.jsx'
import { Main } from './page/main.jsx'
import { Main2 } from './page/main2.jsx'
import { Main3 } from './page/main3.jsx' 
import { Main4 } from './page/main4.jsx'
import  img1 from "./use/img.svg"
import  img2 from "./use/img2.svg"
import  img3 from "./use/img3.svg"
import  img4 from "./use/img4.svg"

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <Header button="Take a scoring test"/>
    <Main/>
    
     <div style={{textAlign:'center', marginTop:"150px"}}><h1 style={{fontSize:"60px",}}>Who has relocated with the help of <br/> Immigram?</h1><p>You can be next! Start your relocation journey now</p></div>
    <section className='section_user'>
     <Main2 img={img1} name="Developer" color="dark"/>
     <Main2 img={img2} name="Data scientists" color="dark" />
     <Main2 img={img3} name="UI designer" color="green" />
     <Main2 img={img4} name="Game developer" color="dark"/>
      
    </section>
    <Main3/>
    <Main4/>
    </>
  )
}

export default App
