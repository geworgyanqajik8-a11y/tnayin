import { useEffect, useState } from "react";
import Card from "./Card";
export default function Products({ searchValue="" }) {
    const [prods, setProds] = useState([]);
    const [timerId, setTimerId] = useState(null)
    useEffect(() => {
         clearTimeout(timerId);
         setTimerId(
            setTimeout(() =>{
             fetch(`https://dummyjson.com/products/search?q=${searchValue}`)
        .then(res => res.json())
        .then(res=>setProds(res.products));
     }, 1000)
         )
        
    }, [searchValue])



if (!prods.length) {
    return <div>
        {searchValue} chi gtnvel
    </div>
}







return <div className="products">
    {prods.map((e) => (
        <Card key={e.id} title={e.title} imgUrl={e.images[0]} price={e.price} />
    ))}
</div>
}