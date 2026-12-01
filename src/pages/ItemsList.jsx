import ItemCard from '../components/ItemCard'
import { api } from "../api/api";
import { useItemStore } from "../store/useItemStore";
import { useState, useEffect} from 'react'


const ItemsList = () => {
    const getItems = useItemStore(state => state.getItems)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setIsError] = useState(null)
    const [stats, setStats] = useState(null)
    useEffect(() => {
        const stats = async () => {
            setIsError(null)
            setIsLoading(true)
            try {
                await getItems()
            } catch (error) {
                console.error(error)
                setIsError(error.items || "чо такое")
            } finally {
                setIsLoading(false)
            }
        }
        stats()
    }, [])
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (e.target.content.value.trim().length === 0) return
        const items = { 
            content: e.target.content.value 
        }

        try {
            await api.createItems(items)
            await getItems()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="container">
            <div className="page-header">
                <h1>Все товары</h1>
            </div>
            <div className="stats">
                <div className="stat-item">
                    <span className="stat-value">{stats?.totalItems ?? 0}</span>
                    <span className="stat-label">Товаров</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.totalBids ?? 0}</span>
                    <span className="stat-label">Ставок</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.activeItems ?? 0}</span>
                    <span className="stat-label">Активных</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.averageTotalPrice ?? 0}</span>
                    <span className="stat-label">Средняя цена</span>
                </div>
            </div>

            <div className="items-grid">
                        <ItemCard/>
            </div>
        </div>
    )
}

export default ItemsList
