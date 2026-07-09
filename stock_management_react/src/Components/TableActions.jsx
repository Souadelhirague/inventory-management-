export default function TableActions({openDelete, openUpdate}){
    return (
            <>
            <div className="p-4 bg-transparent w-1/6 text-zinc-800 flex justify-start items-center gap-12">
            <i className="fa-regular fa-trash-can text-red-500 cursor-pointer"
            onClick={openDelete}></i>
            <i className="fa-regular fa-pen-to-square text-blue-500 cursor-pointer" onClick={openUpdate}></i>
          </div>
    </>
    )
}