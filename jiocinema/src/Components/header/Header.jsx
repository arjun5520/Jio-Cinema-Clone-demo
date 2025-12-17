import styles from './header.module.css'

import { useEffect, useState } from 'react'
import crown from '../../assets/crown.svg'
import searchIcon from '../../assets/ic_search.svg'
import JCLogo from '../../assets/jc_logo_v2.svg'
import jioIcon from '../../assets/jio-logo.png'
import voiceSearchIcon from '../../assets/voice-search.svg'
import Show from '../show/Show'

const Header = (props) => {

    let navLinks = ["Home", "Sports", "Movies", "TV Shows", "More"]
    let [searchTitle, setSearchTitle] = useState("");
    let[filteredMovies, setFilteredMovies] = useState([])

    // useEffect(() => {
    //     console.log(searchTitle)
    // }, [searchTitle])

    useEffect(() => {

        if(searchTitle !== " " )
        {
            let filterMovies = props.movies.filter((movie) => {return movie.name.toUpperCase().includes(searchTitle.toUpperCase())

            })
    
            setFilteredMovies(filterMovies)

        }
        else 
        {
            setFilteredMovies([])
        }




        

    }, [searchTitle])



  return (

    <>

    <header className={styles.header}>
        

         <nav className={styles.navigation}>
             <div className={styles.logo}>
            <img src={JCLogo} alt='logo'/>
            <div className={styles.premium}>
               <img src={crown} alt='image'/> Go Premium
            </div>
            </div>


            <ul className={styles.navLinks}>

                {
                    navLinks.map((link)=>{
                        return <li className={styles.navLink}>{link}</li>
                    })
                } 
                {/* <li>Home</li>
                <li>Sports</li>
                <li>Movies</li>
                <li>TV Shows</li>
                <li>More</li> */}
            </ul>
            
        </nav>

         <div className={styles.search}>

           <div className={styles.searchBox}>
                <div  className={styles.headerIcon}>
                <img src={searchIcon} alt='icon'/>
                </div>
                
                <input type="text" 
                onChange={(event)=>{
                    setSearchTitle(event.target.value)
                }} 
                
                className={styles.searchInput} placeholder='Movies, Shows and More'/>
                <div className={styles.headerIcon}>
                <img src={voiceSearchIcon} alt='icon'/>
                </div>
                <img className={styles.usericon} src={jioIcon} alt='icon'/>
                

            </div> 

        </div>
    
    </header>

    {

        filteredMovies.length !== 0 ?(

            <div className={styles.searchResults}>

    {
    filteredMovies.map((movie) => {
        return <Show movie = {movie}/>
    })
    }


</div>


        ):null
    }


    
    
    </>
   
  )
}

export default Header