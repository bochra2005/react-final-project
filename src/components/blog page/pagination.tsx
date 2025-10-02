export function Pagination (){
    return        <div className="flex justify-center mt-10">
              <div className="flex items-center gap-2">
                <button className="cursor-pointer px-3 py-2 rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-blue-50">
                  Previous
                </button>
                <button className="px-3 py-2 rounded-md bg-blue-600 text-white cursor-pointer">1</button>
                <button className="px-3 py-2 rounded-md bg-white border cursor-pointer border-slate-200 text-slate-600 hover:bg-blue-50">2</button>
                <button className="px-3 py-2 rounded-md bg-white border cursor-pointer border-slate-200 text-slate-600 hover:bg-blue-50">3</button>
                <span className="px-2 text-slate-400">...</span>
                <button className="px-3 py-2 rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-blue-50 cursor-pointer">Next</button>
              </div>
            </div>}
         