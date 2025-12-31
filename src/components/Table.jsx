import Style from './table.module.css';
function Table(){
    return(
    <div className={Style.container}>
        <div>
            <h2>Price comparison</h2>
        </div>
        <div>
            <table border={1} className={Style.tab}>
                <tr>
                    <th>Features</th>
                    <th>Basic</th>
                    <th>Standard</th>
                    <th>Premium</th>
                </tr>
                <tr>
                    <td>Users</td>
                    <td>1</td>
                    <td>5</td>
                    <td>Unlimited</td>
                </tr>
                <tr>
                    <td>Projects</td>
                    <td>5</td>
                    <td>20</td>
                    <td>Unlimited</td>
                </tr>
                <tr>
                    <td>Support</td>
                    <td>Email</td>
                    <td>Priority</td>
                    <td>24/7</td>
                </tr>
            </table>
        </div>
    </div>)
}
export default Table