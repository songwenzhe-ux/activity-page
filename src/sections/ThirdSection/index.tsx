import {FC} from "react";
import Title1Image from '../../assets/title1.jpg';
import Title2Image from '../../assets/title2.jpg';
import CommentImage from '../../assets/comment.jpg';
import styles from './styles.module.scss';
const ThirdSection:FC = () => {
    return (
        <div className={styles.thirdSection}>
            <img src={Title1Image} alt="title1" />
            <img className={styles.comment} src={CommentImage} alt="comment" />
            <img src={Title2Image} alt="title2" />
            <img className={styles.comment} src={CommentImage} alt="comment" />
        </div>
    )
}
export default ThirdSection;