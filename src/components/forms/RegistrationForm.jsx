import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { registerUser } from "../../services/auth";
import styles from "./RegistrationForm.module.css";

// Validasyon şeması
const schema = yup.object({
  name: yup.string().required('İsim gereklidir'),
  email: yup.string()
    .email('Geçerli bir e-posta adresi girin')
    .matches(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, 'Geçerli bir e-posta adresi girin')
    .required('E-posta gereklidir'),
  password: yup.string()
    .min(7, 'Şifre en az 7 karakter olmalı')
    .required('Şifre gereklidir'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Şifreler eşleşmiyor')
    .required('Şifre tekrarı gereklidir')
});

export default function RegistrationForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });
  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const onSubmit = async (data) => {
    setServerError('');
    const result = await registerUser(data.email, data.password, data.name);
    
    if (result.success) {
      setCurrentUser(result.user);
      navigate('/profile');
    } else {
      setServerError(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.authForm}>
      <h2>Registration</h2>
      
      {serverError && (
        <div className={styles.errorMessage}>{serverError}</div>
      )}
      
      <div className={styles.formGroup}>
        <input
          type="text"
          placeholder="Name"
          {...register('name')}
          className={errors.name ? styles.error : ''}
        />
        {errors.name && <span className={styles.errorText}>{errors.name.message}</span>}
      </div>
      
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
      
      <div className={styles.formGroup}>
        <input
          type="password"
          placeholder="Confirm Password"
          {...register('confirmPassword')}
          className={errors.confirmPassword ? styles.error : ''}
        />
        {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword.message}</span>}
      </div>
      
      <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
        {isSubmitting ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}