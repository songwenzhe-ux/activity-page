import React from 'react';
import SecondSection from './sections/SecondSection';
import ThirdSection from './sections/ThirdSection';
import FirstSection from './sections/FirstSection';
import styles from './styles.module.scss';

function App() {
  return (
    <div className={styles.app}>
      <FirstSection />
      <SecondSection />
      <ThirdSection />

    </div>
  );
}

export default App;
