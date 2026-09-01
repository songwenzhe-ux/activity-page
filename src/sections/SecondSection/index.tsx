import {FC, useEffect, useRef, useState} from "react";
import CartoonImage from '../../assets/cartoon.jpg';
import FoodImage from '../../assets/food.jpg';
import MovieImage from '../../assets/movie.png';
import LifeImage from '../../assets/life.jpg';
import LogoImage from '../../assets/logo.png';
import styles from './styles.module.scss';
import classNames from "classnames";
const tabs =[
  { key: 'cartoon', label: '动画', image: CartoonImage },
  { key: 'food', label: '美食', image: FoodImage },
  { key: 'movie', label: '电影', image: MovieImage },
  { key: 'life', label: '生活', image: LifeImage },
];
const TAB_HEIGHT = 56;
const SecondSection: FC = () => {
  const [activeTab, setActiveTab] = useState('cartoon');
  const [isFixed, setIsFixed] =useState<boolean>(false);
  const secondSectionRef = useRef<HTMLDivElement>(null);
  const activate = (key:string) => {
    setActiveTab(key);
    const el =document.querySelector(`[data-id=${key}]`);
    if (el){
        el.scrollIntoView({behavior:'smooth'});
    }

  }
const onScroll = () => {
    if (secondSectionRef.current) {
      const { top } = secondSectionRef.current.getBoundingClientRect();
      setIsFixed(top <= 0);
        
      const sectionNodes = secondSectionRef.current.querySelectorAll('section');
      Array.from(sectionNodes).forEach(sectionEl => {
        const {top} = sectionEl.getBoundingClientRect();
        const key = sectionEl.getAttribute('data-id');
        if (key && top <= TAB_HEIGHT){
          setActiveTab(key);
        }
      })

      }
  }
    useEffect(() => {
      window.addEventListener('scroll',onScroll);
      return () => {
        window.removeEventListener('scroll',onScroll);
      }
    },[])


  return (
    <div className={styles.secondSection} ref={secondSectionRef}>
      <ul className={classNames({[styles.isFixed]:isFixed})}>
        {tabs.map(tab => (
          <li key={tab.key} onClick={() =>activate(tab.key) }>
            <span>{tab.label}</span>
            <span className={classNames(styles.line , { [styles.visible]:activeTab === tab.key})}/>
          </li>
        ))}
      </ul>
      <div>
        {tabs.map(tab => (
          <section data-id={tab.key}>
            <h2>{tab.label}</h2>
            <img src={tab.image} alt={tab.key} />
          </section>
        ))}
      </div>
      <div className={classNames(styles.btnWrapper, { [styles.visible]:isFixed})}>
          <img src={LogoImage} alt="LOGO" />
          <a href="https://www.bilibili.com/" target="_blank">
              <button>APP 内打开</button>
          </a>
          
     </div>
    </div>
  
  );
};

export default SecondSection;