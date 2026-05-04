
import { Link } from 'react-router-dom';
import Title from '../components/common/Title';
import PetBlock from '../components/common/PetBlock';
import LoginForm from '../components/forms/LoginForm';
import styles from './AuthPage.module.css';

export default function LoginPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.container}>
        <Title>Welcome Back</Title>
        
        <div className={styles.authWrapper}>
          <PetBlock />
          
          <div className={styles.authContent}>
            <LoginForm />
            
            <div className={styles.authLink}>
              Don't have an account? <Link to="/register">Register</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}