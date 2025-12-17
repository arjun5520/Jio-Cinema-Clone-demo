
import { useState } from 'react'
import styles from './tags.module.css'

const Tags = () => {

    let [tags, setTags] = useState([
        "For You",
        "Premium",
        "Laughter Chefs",
        "MTV Roadies XX",
        "News",
        "Big Boss",
        "KKK 12",
        "Cricket",
        "Free Movies",
        "Kids and Family",
        "AUS vs IND",
        "TOP 10",
        "TATA IPL "
    ])



  return (
    <>
    <div className={styles.tags}>

        {
            tags.map((tag)=>{
                return <p className={styles.tag}>{tag}</p>
            })

        }


    </div>
    
    </>
  )
}

export default Tags
