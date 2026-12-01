import { Head, useForm } from '@inertiajs/react';

export default function Create() {
    const {data, setData, processing, post, errors} = useForm({
        blogContent : ''
    })
    function handleMySubmit(e){
        e.preventDefault()
        console.log(data)
    }
    return (
        <>
            <Head title="Dashboard" />
            <div className="h-full flex-col gap-4 rounded-xl p-4 w-[75%] mx-auto">
                <form onSubmit={handleMySubmit} className='flex gap-2 flex-col h-full'>
                    <textarea onChange={(e)=>setData('blogContent', e.target.value)} value={data.blogContent} type="text" name="" id="" placeholder='Content'
                    className='border rounded-md p-2 h-[50%] max-h-[30%] '/>
                    <button className='self-start'>Submit</button>
                </form>

            </div>
        </>
    );
}

