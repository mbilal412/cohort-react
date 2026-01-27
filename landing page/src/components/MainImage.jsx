import novak from '../assets/novak.avif';
import rafael from '../assets/rafael.webp';
import roger from '../assets/roger.avif';
const MainImage = () => {
    return(
        <div className="mainImage">
            <div className="content">

            <h1>
                Unleash Your Inner Champion Today. <br />All In One Place.
            </h1>
            <p>
                Join the ultimate tennis experience — where passion meets performance, <br />and every swing brings you closer to victory.
            </p>
            <a href="#"> Start your own journey</a>
            </div>
            <div className="footer">
                <div className="left">
                    <p>Train wtih real professionals. Get the real results.</p>
                    <div className="professionalsImage">
                        <img id="img-1" src={roger} alt="" />
                        <img id="img-2" src={rafael} alt="" />
                        <img id='img-3' src={novak} alt="" />
                    </div>
                </div>
                <div className="right">
                    <a href=""><span>Instagram </span><i class="ri-arrow-right-up-long-line"></i></a>
                    <a href=""><span>Facebook</span> <i class="ri-arrow-right-up-long-line"></i></a>
                    <a href=""><span>TikTok</span> <i class="ri-arrow-right-up-long-line"></i></a>
                </div>
            </div>
            
        </div>

    )
    
}

export default MainImage