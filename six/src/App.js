import './App.css'
import data from './data.json'
import ImageGallery from "react-image-gallery";
import { useState } from 'react';

function App(){
    const collections = data.collections;
    const [searchValue,setSearchValue] = useState('');
    const cats = data.categories;
    const [categoryId,setCategoryId] = useState(0);


    return(
        <div className='main'>
            <h1>My photo collect</h1>
            <div className="top">
                <ul className="tags">
                    {
                        cats.map((obj,index)=>(
                            <li key={index}
                            onClick={()=>{setCategoryId(index)}}
                            className={categoryId === index ?  'active':''}
                            >{obj.name}</li>
                        ))
                    }
                </ul>
            </div>
            <div className="search">
                <input type="text" className='search-input' placeholder='поиск по назв' value={searchValue}
                onChange={e=>setSearchValue(e.target.value)} />
            </div>
            <div className="image-gallery-wrapper">
                {collections.filter(obj=>obj.name.toLowerCase().includes(searchValue.toLowerCase()) &&
                (categoryId === obj.category || categoryId === 0)
                ).map((obj,index)=>(
                    <div className='collection' key={index}>
                        <h2>{obj.name}</h2>
                        <ImageGallery items={obj.photos}/>
                    </div>
                    
                ))}
            </div>
        </div>
    )
}
export default App;