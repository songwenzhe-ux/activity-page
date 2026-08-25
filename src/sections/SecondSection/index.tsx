import {FC, useState} from "react";
import CartoonImage from '../../assets/cartoon.jpg';
import FoodImage from '../../assets/food.jpg';
import MovieImage from '../../assets/movie.png';
import LifeImage from '../../assets/life.jpg';
import styles from './styles.module.scss';
import classNames from "classnames";
const tabs =[
  { key: 'cartoon', label: '动画', image: CartoonImage },
  { key: 'food', label: '美食', image: FoodImage },
  { key: 'movie', label: '电影', image: MovieImage },
  { key: 'life', label: '生活', image: LifeImage },
];

const SecondSection: FC = () => {
  const [activeTab, setActiveTab] = useState('cartoon');

  return (
    <div className={styles.secondSection}>
      <ul>
        {tabs.map(tab => (
          <li key={tab.key} onClick={() => setActiveTab(tab.key)}>
            <span>{tab.label}</span>
            <span className={classNames(styles.line , { [styles.visible]:activeTab === tab.key})}/>
          </li>
        ))}
      </ul>
      <div>
        {tabs.map(tab => (
          <section key={tab.key}>
            <h2>{tab.label}</h2>
            <img src={tab.image} alt={tab.key} />
          </section>
        ))}
      </div>
    </div>
  );
};

export default SecondSection;