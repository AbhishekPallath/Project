import Style from './Banner.module.css'
function Banner(){
    return(
        <div className={Style.ban}>
            <h1>Simple & Affordable Pricing</h1>
            <p>Choose a plan that works for both you and your team</p>
        </div>
    )
}
export default Banner