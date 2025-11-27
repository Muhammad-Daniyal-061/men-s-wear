import ProductDisplayBlock from "../../components/ProductDisplayBlock.jsx";
import { Link } from "react-router-dom";


function ProductsPage() {

    
    return (
        <>
            <div className="h-full w-full  flex  bg-white overflow-hidden" >
               <div className="flex justify-center items-center w-[95%] shadow-2xl mt-5 bg-[#f4f3ee] rounded-3xl ">
                 <div className=" flex justify-center items-center h-full  mt-10 w-[70%] gap-5 ">
                     <SideComponent/>
              <div className="h-full w-full">  
                <h1 className="text-4xl font-semibold pt-2 pb-2 capitalize ">shop by category</h1>           
                <ProductDisplayBlock/></div>
            </div>
               </div>
            </div>
        </>
    )
}



function SideComponent (){
    return(
    <>
   <div className="w-[30%] h-full bg-white  rounded-xl  flex flex-col gap-10 pt-10 ">
    {/* <Link to={"/home"} className=" w-full"  ><div className="w-full px-15 py-4" >home</div></Link> */}
    <Link to={"/sneakers"} className=" w-full" ><div className="w-full px-10 py-5  hover:bg-blue-950 hover:text-white rounded-xl" >Sneakers</div></Link>
    <Link to={"/kameezshalwar"} className=" w-full" ><div className="w-full px-10 py-5 hover:bg-blue-950 hover:text-white rounded-xl" >Kameez Shalwar</div></Link>
    <Link to={"/eventwearings"} className=" w-full" ><div className="w-full px-10 py-5 hover:bg-blue-950 hover:text-white rounded-xl" >Event Wearings</div></Link>
    <Link to={"/watches"} className=" w-full" ><div className="w-full px-10 py-5 hover:bg-blue-950 hover:text-white rounded-xl" >Watches</div></Link>
    <Link to={"/jeans"} className=" w-full" ><div className="w-full px-10 py-5 hover:bg-blue-950 hover:text-white rounded-xl" >Jeans</div></Link>
    <Link to={"/officialshirts"} className=" w-full" ><div className="w-full px-10 py-5 hover:bg-blue-950 hover:text-white rounded-xl" >Official Shirts</div></Link>
   </div>
    </>
    )
}



export default ProductsPage;