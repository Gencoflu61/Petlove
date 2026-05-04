
import { Link } from 'react-router-dom';
import Title from '../components/common/Title';
import PetBlock from '../components/common/PetBlock';
import RegistrationForm from '../components/forms/RegistrationForm';
import  styles from './AuthPage.module.css';

export default function RegisterPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.container}>
        <Title>Create Account</Title>
        
        <div className={styles.authWrapper}>
          <PetBlock />
          
          <div className={styles.authContent}>
            <RegistrationForm />
            
            <div className={styles.authLink}>
              Already have an account? <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}