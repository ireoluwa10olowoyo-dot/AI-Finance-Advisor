import { Link } from "react-router-dom";

function Banner(){

    return(<>

    <div className="banner-container">
    <h1>FINANCE ADVISOR</h1><img src="/images/robot.png" alt="Robot"/>
    <nav className="Navigation">
        <Link to="/app" className="links"> Home</Link>
        <Link to="/chat" className="links"> Chat</Link>
        <Link to="/pricing" className="links">Pricing</Link>
        <Link to="/learn" className="links"> Learn</Link>
        <Link to="/signin" className="links">Sign In</Link>
        <Link to="/login" className="links">Log In</Link>
    </nav>
    </div>
    </>)

}
export default Banner;