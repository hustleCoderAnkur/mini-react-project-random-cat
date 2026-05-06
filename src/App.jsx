import { useEffect, useState } from "react"  

function App() {
  const [cat, setCat] = useState(null)  
  const [error, setError] = useState(null)  

  const fetchCat = () => {
    fetch("https://api.freeapi.app/api/v1/public/cats/cat/random")
      .then(res => res.json())
      .then(result => {
        setCat(result.data)  
      })
      .catch(err => {
        setError(err.message)  
      })  
  }  

  useEffect(() => {
    fetchCat()  
  }, [])

  if (error) {
    return <h2>{error}</h2>  
  }

  if (!cat) {
    return <h2>Loading...</h2>  
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8  bg-gray-200 px-4">

      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg text-center max-w-sm w-full overflow-hidden border border-gray-200 hover:shadow-xl transition">

        <img
          src={cat.image}
          alt={cat.name}
          className="w-full h-52 object-cover"
        />

        <div className="p-5">
          <h2 className="text-xl font-semibold text-gray-800 tracking-tight">
            {cat.name}
          </h2>

          <p className="text-xs text-gray-400 mt-1 uppercase tracking-wide">
            {cat.origin}
          </p>

          <div className="flex justify-center gap-3 mt-3 text-xs">
            <span className="bg-gray-100 px-2 py-1 rounded-md text-gray-600">
              Life: {cat.life_span}
            </span>
            <span className="bg-gray-100 px-2 py-1 rounded-md text-gray-600">
              {cat.weight.metric} kg
            </span>
          </div>

          <p className="text-sm mt-4 text-gray-600 leading-relaxed line-clamp-3">
            {cat.description}
          </p>
        </div>
      </div>

      <button
        onClick={fetchCat}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition transform active:scale-95"
      >
        Get New Cat
      </button>

    </div>
  )
}

export default App  