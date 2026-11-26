import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

interface DashboardProps {
    wishlistItem: Product[];
}

export default function WishList({wishlistItem}:DashboardProps){

    return (
        <>
            <Head title='Wishlist'/>
            <AuthenticatedLayout>
                {wishlistItem?.map((item, index)=>{
                    return(
                        <div key={index}>
                            <p>{item.title}</p>
                        </div>
                    )
                })}
            </AuthenticatedLayout>
        </>
    )
}
