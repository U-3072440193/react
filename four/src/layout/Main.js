import React from "react";
import './Main.css'
import MovieList from "../Components/MovieList";
import Preloader from "../Components/Preloader";
import Search from "../Components/Search";

class Main extends React.Component{
    state={
        movies:[],
        loading: true,
        count: 0
    }
    componentDidMount(){
        fetch('http://www.omdbapi.com/?apikey=68c6159e&s=ert').then(response => response.json())
        .then(data=> this.setState({movies:data.Search, loading: false,count: data.totalResults}))
    }

    searchMovie =(str,type='all',page)=>{
        this.setState({loading:true})
        fetch(`http://www.omdbapi.com/?apikey=68c6159e&s=${str}${type !== 'all' ? `&type=${type}` :''}${`&page=${page}`}`)
        .then(response => response.json())
        .then(data => this.setState({ movies: data.Search, loading: false,count: data.totalResults }))
    }

    render(){
        let limit = 10;
        let totalPages = Math.cell(this.props.totalCount/limit)
        const {movies,loading,count} = this.state
        let num = [];
        for(let i=1;i<=totalPages;i++){
            num.push(i);
        }
        return(
            <div className="main">
                <div className="wrap">
                    <Search searchMovie ={this.searchMovie} totalCount={count}/>
                    {loading ? <Preloader/> : <MovieList movies={movies}/> }
                    
                </div>
            </div>
        )
    }
}
export default Main;