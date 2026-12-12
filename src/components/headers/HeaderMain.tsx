import styles from '../../assets/styles/headers/HeaderMain.module.css'
import logoheaderImg from '../../assets/header/logoheader.png'
import bagImg from '../../assets/header/bag.png'
import notifImg from '../../assets/header/notif.png'
import personImg from '../../assets/header/person.png'

export function HeaderMain(){
    return (
        <div className={styles.allheader}>
            <div className={styles.headerdiv}>
                <div className={styles.threeinf}>
                    <div className={styles.info}>КАТАЛОГ</div>
                    <div className={styles.info}>ПРО НАС</div>
                    <div className={styles.info}>КОНТАКТИ</div>
                </div>
                <div className={styles.headerlogo}>
                    <img src={logoheaderImg}/>
                </div>
                <div className={styles.bagpersdiv}>
                    <div className={styles.bagdiv}>
                        <img className={styles.bagicon} src={bagImg}/>
                        <img className={styles.notif} src={notifImg}/>
                        <span className={styles.notif}>1</span>
                    </div>
                    <img className={styles.personicon} src={personImg}/>
                </div>
            </div>
        </div>
    )
}