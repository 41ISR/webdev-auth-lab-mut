import { useItemStore } from "../store/useItemStore";
import { useUserStore } from "../store/useUserStore";
import { Link } from 'react-router-dom';

const ItemCard = ({ imageUrl }) => {
    const LinkCard = ({ id, active, title, description, price, count, username }) => {
    const getItems = useItemsStore(state => state.getItems)
    return (
        <div className="item-card">
            <img src={imageUrl} className="item-image" />
            <div className="item-content">
                <span className="status-badge status-active">{active}</span>
                <h3 className="item-title">{title}</h3>
                <p className="item-description">{description}</p>
                <div className="item-footer">
                    <div>
                        <div className="item-price">{price}</div>
                        <div className="bid-info">
                            {price}
                            <span className="bid-count">{count}</span>
                        </div>
                    </div>
                    <div className="item-meta">
                        <span className="item-seller">Продавец: {username}</span>
                    </div>
                </div>
            </div>
        </div>
    )}
}


export default ItemCard
