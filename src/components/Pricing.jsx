import Style from './Pricing.module.css'
function Pricing(){
    return(
        <div className={Style.container}>
            <div className={Style.heading}>
                <h1>Pricing Plans</h1>
            </div>
                <div className={Style.price}>
                    <div className={Style.card}>
                        <div>
                            <h3>Basic</h3>
                            <h1>$499 / month</h1>
                        </div>
                        <div>
                            <ul>
                                <li>1 user</li>
                                <li>5 Projects</li>
                                <li>Email Support</li>
                            </ul>
                            <button>Choose Plan</button>
                        </div>
                    </div>
                    <div className={Style.cardm}>
                        <div>
                            <h3>Standard</h3>
                            <h1>$999 / month</h1>
                        </div>
                        <div>
                            <ul>
                            <li>5 user</li>
                            <li>20 Projects</li>
                            <li>Priority Support</li>
                            </ul>
                            <button>Choose Plan</button>
                        </div>
                    </div>
                    <div className={Style.card}>
                        <div>
                            <h3>Premium</h3>
                            <h1>$1499 / month</h1>
                        </div>
                        <div>
                            <ul>
                            <li>unlimited user</li>
                            <li>unlimited Projects</li>
                            <li>24/7 Support</li>
                            </ul>
                            <button>Choose Plan</button>
                        </div>
                    </div>
                </div>
            </div>
    )
}
export default Pricing