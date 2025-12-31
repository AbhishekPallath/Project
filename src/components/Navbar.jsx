import Style from './Navbar.module.css'
function Navbar(){
    return(
        <div className={Style.container}>
            <div>
                <h1 align="center">Derek App</h1>
            </div>
            <div >
                <ul className={Style.nav}>
                    <li><a href="">Home</a></li>
                    <li><a href="">Pricing</a></li>
                    <li><a href="">Contact</a></li>
                </ul>
            </div>
        </div> 
    )
}
export default Navbar