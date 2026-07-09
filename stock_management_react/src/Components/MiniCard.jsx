export default function MiniCard({title, value, percen, icon}){
   const baseCard='bg-white/60 backdrop-blur-sm border-white/40 shadow-lg';
    const getTitle=()=>{
    // console.log(title);
       switch (title) {
            case "Total Revenue":
                return `${baseCard} text-blue-700`;
           case "Total Sales":
                return `${baseCard} text-emerald-700`;
            case "Products":
                return `${baseCard} text-violet-700`;
            case "Suppliers":
                return `${baseCard} text-orange-700`;
          
        }
    }

       const getIcon=()=>{
    console.log(title);
       switch (title) {
            case "Total Revenue":
                return "dollar";
           case "Total Sales":
                return "cart-shopping";
            case "Products":
                return "cubes";
            case "Suppliers":
                return "users";
            default:
                return" "
        }
    }
    return(
        <div className={`flex flex-col relative  gap-3 p-2 px-4  ${getTitle()}  rounded-lg   `}>
          <h3 className="text-zinc-700 text-[15px]">{title}</h3>
          <i className={`fa-solid fa-${getIcon()} absolute right-4 top-4 text-center bg-green-100 py-3 w-[40px] h-[45px] rounded-xl text-green-600`}></i>
          <h1 className="font-bold text-2xl 
          ">{value}</h1>
          <h3 className="text-green-700">{percen}<span className="relative left-1 text-zinc-600  text-[14px]">vs last month</span></h3>
        </div>
    )
}