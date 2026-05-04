import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { loginUser } from '../../services/auth';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import styles from './AuthForm.module.css';

// Validasyon şeması
const schema = yup.object({
  email: yup.string()
    .email('Geçerli bir e-posta adresi girin')
    .matches(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, 'Geçerli bir e-posta adresi girin')
    .required('E-posta gereklidir'),
  password: yup.string()
    .min(7, 'Şifre en az 7 karakter olmalı')
    .required('Şifre gereklidir')
});

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const onSubmit = async (data) => {
    setServerError('');
    const result = await loginUser(data.email, data.password);
    
    if (result.success) {
      setCurrentUser(result.user);
      navigate('/profile');
    } else {
      setServerError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.authForm}>
      <h2>Login</h2>
      
      {serverError && (
        <div className={styles.errorMessage}>{serverError}</div>
      )}
      
      <div className={styles.formGroup}>
        <input
          type="email"
          placeholder="Email"
          {...register('email')}
          className={errors.email ? styles.error : ''}
        />
        {errors.email && <span className={styles.errorText}>{errors.email.message}</span>}
      </div>
      
      <div className={styles.formGroup}>
        <input
          type="password"
          placeholder="Password"
          {...register('password')}
          className={errors.password ? styles.error : ''}
        />
        {errors.password && <span className={styles.errorText}>{errors.password.message}</span>}
      </div>
      
      <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
        {isSubmitting ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}