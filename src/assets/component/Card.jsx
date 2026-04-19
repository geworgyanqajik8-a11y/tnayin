export default function Card({title,imgUrl,price}){
    return <div className="card">
            <img src={imgUrl} alt={title} />
            <h3>{title}</h3>
            <span>{price}</span>
    </div>
}
