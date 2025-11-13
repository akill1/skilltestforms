import React from 'react';
import Lottie from 'lottie-react';
import styles from './SuccessPage.module.css';
// 1. Import the Lottie JSON file
import successAnimationData from '../../../assets/SkillTest/success-animation.json'; 

const SuccessPage = () => {
  return (
    <div className={styles.successWrapper}>
      <div className={styles.lottieContainer}>
        {/* 2. Render the Lottie component */}
        <Lottie 
          animationData={successAnimationData} 
          loop={false} // Make it play only once
        />
      </div>
      <h2 className={styles.successText}>
        Temp Id Generated Successfully
      </h2>
    </div>
  );
};

export default SuccessPage;