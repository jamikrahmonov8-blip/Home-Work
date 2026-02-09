import img1 from "../assets/img1.svg"
import img2 from "../assets/img2.svg"
import img3 from "../assets/img3.svg"
export function Main() {
    return(
        <main>
            <section className="section_mian1">
                <article>
                    <h1 style={{fontSize:"60px"}}>Immigration made easy</h1>
                    <p style={{width:"890px",fontSize:"24px"}}>Urelocation simplifies the visa process for you and your international employees. We’ll handle the fine details so you can focus on other tasks</p>
                </article>
                <article className="art1">
                    <div>
                        <h1 style={{fontSize:"36px"}}>Fast Service</h1>
                        <p style={{width:"500px",fontSize:"18px"}}>We research, build, submit, and get approved visas in a fraction of the time while working around your timelines.</p>
                    </div>
                    <img src={img1} alt="" />
                </article>
                <article className="art2">
                     <img src={img2} alt="" />
                     <div>  
                        <h1 style={{fontSize:"36px"}} >Full control and visibility</h1>
                        <p style={{width:"400px"}}>Our intuitive platform guides you and your employee through every step of the immigration process, with at-a-glance status updates along the way.</p>
                     </div>
                </article>
                <article className="art1">
                    <div>
                        <h1 style={{fontSize:"36px"}}>Personalized case managers</h1>
                        <p style={{width:"505px",fontSize:"18px"}}>Feel confident with our team of global mobility experts. They’re on hand to answer all your questions, letting you focus on what really matters.</p>
                    </div>
                    <img src={img3} alt="" />
                </article>
            </section>
        </main>
    )
}