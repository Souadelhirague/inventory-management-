export default function Modal({children}){
    return (
        <div className='fixed inset-0 backdrop-blur-sm bg-black/40 z-101  flex justify-center items-center'>
          <div className="modal-animation w-[50%]  rounded-2xl bg-white border-t-4 border-emerald-500 p-4" >
          {children}
          </div>
      </div>
    )
}