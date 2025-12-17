import styles from './channels.module.css'




import channel1 from '../../assets/channel1.avif'
import channel2 from '../../assets/channel2.webp'
import channel3 from '../../assets/channel3.avif'
import channel4 from '../../assets/channel4.avif'
import channel5 from '../../assets/channel5.avif'
import channel6 from '../../assets/channel6.avif'
import channel7 from '../../assets/channel7.avif'

const Channels = () => {
  return (
    <>
    
    <div className={styles.channels}>

        <img src={channel1} alt='channel1'/>
        <img src={channel2} alt='channel2'/>
        <img src={channel3} alt='channel3'/>
        <img src={channel4} alt='channel4'/>
        <img src={channel5} alt='channel5'/>
        <img src={channel6} alt='channel6'/>
        <img src={channel7} alt='channel7'/>


    </div>
    
    </>



  )
}

export default Channels
