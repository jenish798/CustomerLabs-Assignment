
export default function SuccessToast({message}){
    return(
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-md shadow-md animate-fadeIn">
            {message}
        </div>
    )
}