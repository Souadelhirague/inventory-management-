export default function NextButton({current, lastPage, onclick}){
    return(
        <button 
        disabled={current===lastPage}
        className={` py-1 px-3 bg-white border-1 border-zinc-400 rounded-xl text-zinc-700 hover:bg-zinc-50 cursor-pointer ${current=== lastPage?'opacity-50 cursor-not-allowed':''}`}
       onClick={onclick}>Next <i className="fa-solid fa-angles-right"></i></button>
    )
}