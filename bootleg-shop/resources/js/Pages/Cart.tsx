import { router, usePage } from "@inertiajs/react";
import {Head} from "@inertiajs/react";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

interface carts {
    id: number
    pivot:{
        id : number
        quantity : number
    }
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

interface cartsProps {
    carts: carts[];
}

export default function({ carts }:cartsProps){
    const user = usePage().props.auth.user;

    const totalPrice = carts.reduce((totalPrice, item)=>{
        return totalPrice + (item.price * item.pivot.quantity)
    }, 0)
    const cleantotalPrice = Number(totalPrice.toFixed(2))

    const totalItem = carts.reduce((count, item)=>{
        return count + item.pivot.quantity;
    }, 0)
    {console.log(cleantotalPrice)}
    return (
        <>
            <Head title="Cart"/>
            <AuthenticatedLayout>
                {/* main body */}
                <div className="flex w-full  justify-center">
                    {/* smaller body */}
                    <div className="mt-3 w-[90%] flex gap-2">

                        {/* Cart items wrapper */}
                        <div className="flex flex-col gap-3 w-full">
                            <p className="text-white text-4xl font-extrabold ">Your cart</p>
                            {carts.map((cart, index)=>{
                                return (
                                    <div key={cart.pivot.id} className="flex bg-white border p-5 border-brown">
                                        <img src={cart.image} className="size-30 shadow-2xl bg-mist-500 p-2 border" alt="" />
                                        <div className="flex flex-col ml-3">
                                            <p>{cart.title}</p>
                                            <p className="text-mist-500">{cart.price}$ Each</p>
                                            <p>X{cart.pivot.quantity}</p>
                                            <button onClick={()=>{router.delete(`/cart/${cart.id}/delete`), console.log(cart.pivot.id)}} className="bg-red-500 max-w-30 p-1">Take out of cart</button>
                                        </div>

                                    </div>
                                )
                            })}
                        </div>
                        <div className="w-[30%] mt-8 ml-5 bg-white p-5 h-fit gap-2 flex flex-col justify-around">
                            <p className="text-xl">Order summary</p>
                            <p>Items ({totalItem})</p>
                            <div className="w-[90%] h-px bg-black"></div>
                            <div className="flex justify-between font-bold text-xl">
                                <p>Total : </p><span className="self-end">{cleantotalPrice}$</span>
                            </div>
                            <button className="bg-brown p-2">Checkout</button>
                            <button className="text-sm text-mist-600" onClick={()=>{router.get('/dashboard')}}>Keep shopping</button>
                        </div>

                    </div>

                </div>

            </AuthenticatedLayout>



        </>
    )
}
