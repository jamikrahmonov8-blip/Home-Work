import logo from "../assets/logo.png"
import man from "../assets/man.svg"
import round from "../assets/round.png"
export function Header(params) {
    return(
        <header>
            <div className="bool">
                <img src={round} alt="" />
            </div>
        <div className="div_header" >
            <div className="div1">
            <img src={logo} alt="" />
            <div>
                <p style={{width:"163px",fontSize:"13px"}}>One platform meeting all your relocation needs</p>
            </div>
                            </div>
            <div className="div2">
               <p>Home</p>
               <p>Services</p>
               <p>Blog</p>
               <p>Contact </p>
            </div>
            <button className="btn">
             {params.button}
            </button>
        </div>
        <div className="imgbach">
          
        </div>
    <section className="section_header">
        <article>
            <h1 style={{width:"600px",fontSize:"70px"}}>One platform meeting all your relocation needs</h1>
            <p style={{width:"500px",fontSize:"24px"}}>Get a Global Talent Visa and relocate to the UK. Start your journey now</p>
            <div className="div3">
                <button className="btn">✔️ Take a scoring test</button>
                <p style={{width:"335px",fontSize:"16px"}}>Evaluate your chances and get detailed feedback from our team</p>
            </div>
        </article>
        <article>
            <img src={man} alt="" />
        </article>
    </section>
        </header>
    )
}