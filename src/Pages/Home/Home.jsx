import Category from '../../Components/Category/Category';
import FeatureProduct from '../../Components/Featured/FeatureProduct';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <div className='overflow-x-hidden'>

        {/* Categories Sections */}
        <Category/>


        {/* featured Product */}
        <FeatureProduct/>

       
        {/* Buttons */}
      <div className="max-w-4xl mx-auto px-4 mt-10 mb-10">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
          
          <button
            className="w-full sm:w-1/2 lg:w-1/3 h-14 sm:h-16
                      bg-black text-white text-base sm:text-lg font-medium
                      rounded-md transition
                      hover:bg-gray-900 active:scale-95"
          >
            Browse as guest
          </button>

          <Link
            to="/signup"
            className="w-full sm:w-1/2 lg:w-1/3 h-14 sm:h-16
                      bg-black text-white text-base sm:text-lg font-medium
                      rounded-md flex items-center justify-center
                      transition
                      hover:bg-gray-900 active:scale-95"
          >
            Become a member
          </Link>

        </div>
      </div>

       

      
      

    </div>
  )
}

export default Home;
