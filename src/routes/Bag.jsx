import { useSelector } from "react-redux";
import BagItems from "../componenets/BagItems";
import BagSummary from "../componenets/BagSummary";


const Bag=()=>{
 const items=useSelector(store=>store.items)
return (


    <main>
      <div className="bag-page">
        <div className="bag-items-container"><BagItems item={items[0]}></BagItems>
        </div>
        <BagSummary></BagSummary>
        

      </div>
    </main>
    



)

}
export default Bag;