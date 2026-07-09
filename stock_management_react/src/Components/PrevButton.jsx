export default function PrevButton({current, onclick}){
return(
    <button className= {`py-1 px-3 bg-white border-1 border-zinc-400 rounded-xl text-zinc-700 hover:bg-zinc-50 cursor-pointer ${current===1?'opacity-50 cursor-not-allowed':''} `} disabled={current===1} 
    onClick={onclick}><i className="fa-solid fa-angles-left"></i> Prev </button>
)
}