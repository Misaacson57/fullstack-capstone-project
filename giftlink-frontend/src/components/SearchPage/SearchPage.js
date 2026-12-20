import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import {urlConfig} from '../../config';

function SearchPage() {

    //Task 1: Define state variables for the search query, age range, and search results.
    const categories = ['Living', 'Bedroom', 'Bathroom', 'Kitchen', 'Office'];
    const conditions = ['New', 'Like New', 'Older'];
    
    const [searchQuery, setSearchQuery] = useState('');
    const [ageRange, setAgeRange] = useState(6);
    const [searchResults, setSearchResults] = useState([]);


    useEffect(() => {
        // fetch all products
        const fetchProducts = async () => {
            try {
                let url = `${urlConfig.backendUrl}/api/gifts`
                console.log(url)
                const response = await fetch(url);
                if (!response.ok) {
                    //something went wrong
                    throw new Error(`HTTP error; ${response.status}`)
                }
                const data = await response.json();
                setSearchResults(data);
            } catch (error) {
                console.log('Fetch error: ' + error.message);
            }
        };

        fetchProducts();
    }, []);


    // Task 2. Fetch search results from the API based on user inputs.
    const handleSearch = async () => {
        
       
           
        try{

            //make the api url
            const baseUrl = `${urlConfig.backendUrl}/api/search?`;

            //define the api endopoint
            const queryParams = new URLSearchParams ({
                name: searchQuery,
                age_years: ageRange,
                category: document.getElementById('categorySelect').value,
                condition: document.getElementById('conditionSelect').value,
            }).toString();

            
            //make the search result
            const response = await fetch(`${baseUrl}${queryParams}`);
            
            //check response status
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            //convert response to JSON
            const data = await response.json();

            //update searchResult State
            setSearchResults(data);

        } catch (error){
            console.log('Error on Handle Search Part, Message: ' + error.message);
        }
    };


    const navigate = useNavigate();

    const goToDetailsPage = (productId) => {
        // Task 6. Enable navigation to the details page of a selected gift.
        navigate(`/app/product/${productId}`);
    };




    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="filter-section mb-3 p-3 border rounded">
                        <h5>Filters</h5>
                        <div className="d-flex flex-column">
                            {/*Task 3: Dynamically generate category and condition dropdown options.*/}
                                <label htmlFor="categorySelect">Category</label>                            
                                <select id='categorySelect' className='form-select'>  
                                  <option value="">All Categories</option>
                                  {categories.map((category, index) => (
                                        <option key={index} value={category}>{category}</option>
                                   ))}
                                </select>

                                <label htmlFor="conditionSelect">Condition</label>
                                <select id='conditionSelect' className='form-select'>
                                    <option value="">Any Condition</option>
                                    {conditions.map((condition, index) => (
                                        <option key={index} value={condition}>{condition}</option>
                                    ))}
                                </select>
                            {/* Task 4: Implement an age range slider and display the selected value. */}
                            <div className="sliderContainer">
                                <label htmlFor="ageRange">Maximum Age: {ageRange}</label>
                                <input 
                                    id="ageRange"
                                    type="range" 
                                    className="form-range"
                                    min={0} 
                                    max={10} 
                                    step={1}
                                    value={ageRange}
                                    onChange={(e) => setAgeRange(Number(e.target.value))}
                                />
                            </div>
                        </div>
                    </div>
                    {/* Task 7: Add text input field for search criteria*/}
                    <div className="form-group">
                        <label htmlFor='searchCriteria'className='form-label'> Search</label>
                        <input 
                            id='searchCriteria'
                            type="text" 
                            className='form-control' 
                            value={searchQuery} 
                            onChange = {(e) => setSearchQuery(e.target.value)} 
                            placeholder='Search'
                        />
                    </div>

                    {/* Task 8: Implement search button with onClick event to trigger search:*/}
                    <button className='btn btn-primary w-100 mb-3' onClick={handleSearch} >
                            Search
                        </button>
                    {/*Task 5: Display search results and handle empty results with a message. */}
                    <div className = "search placeholder">
                        {searchResults.length > 0 ? (
                            searchResults.map((product) => (
                                <div key={product.id} className='card mb-3'>
                                    <img src={product.image} alt={product.name} className='card-img-top' />
                                    <div className="card-body">
                                        <h5 className="card-title">{product.name}</h5>
                                        <p className="card-text">{product.description.slice(0, 100)}...</p>
                                  </div>
                                    <div className="card-footer">
                                        <button onClick={() => goToDetailsPage(product.id)} className="btn btn-primary">
                                            View More
                                        </button>
                                     </div>
                                </div>
                            ))
                        ) : (
                            <div className="alert alert-info" role="alert">
                                 No products found. Please revise your filters.
                             </div>
                        )}


                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchPage;
