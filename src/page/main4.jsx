import img from "../assets/good.svg"
import user from "../assets/user.svg"
import img1 from "../assets/goo.svg"
import img2 from "../assets/goo1.svg"
import img3 from "../assets/button.svg"
export function Main4() {
    return (
        <section className="sok">
            <div>
                <h1 style={{ fontSize: "60px" }}>What  is<br />
                    URElocation Platform?</h1>
                <h1>Full transparency</h1>
                <p>Live dashboard overviewing the full process</p>
            </div>
            <div className="good">
                <img src={img} alt="" />
            </div>
            <article>
                <div className="d1">
                    <h1 style={{ fontSize: "60px" }}>Not sure if you're eligible?</h1>
                    <p>Calculate your chances and get detailed feedback from our team</p>
                    <button className="btn">Take a scoring test</button>
                </div>
                <h1 style={{ fontSize: "60px" }}>Testimonials</h1>
                <div className="box">
                    <div className="imgdirec">
                    <img  src={img1} alt="" />
                    <img src={img2} alt="" />
                                            </div>
                    <div className="d2">
                        <img src={user} alt="" />
                        <p>Adriano K.</p>
                    </div>
                    <div className="d3">
                        <p style={{ fontSize: "22px" }}>I was referred to Immigram by my Ukrainian colleague. What has surprised me the most? I was amazed how the Immigram Team understood the twists and turns of AI and algorithms I worked on at companies like Goldman Sachs and Nomura</p>
                        <p style={{ fontSize: "18px" }}>I have a broad experience in academic research with more than 30 published journal papers and book chapters related to Data Science, Machine Learning, Statistical Methods, Optimization, and Finance.I was surprised that Immigram Team were able to compile my research papers in a way that you could tell they comprehended my scientific activity and not just bibliographe it.At the end of the day, I came to Immigram for a visa and got the visa</p>
                    </div>
                </div>
            </article>
            <article className="article_com">
                <h1 style={{fontSize:"60px"}}>FAQ</h1>
                <div>
                    <p>What does a Global Talent Visa offer?</p>
                    <img src={img3} alt="" />
                </div>
                <div>   
                    <p>Who can apply for the Global Talent Visa?</p>
                    <img src={img3} alt="" />
                </div>
                <div>
                    <p>What does a Global Talent Visa offer?</p>
                    <img src={img3} alt="" />
                </div>
                <div>
                    <p>What does Immigram offer?</p>
                    <img src={img3} alt="" />
                </div>
            </article>
        </section>
    )
}