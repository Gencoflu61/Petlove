import styles from './PetBlock.module.css';

export default function PetBlock() {
    return (
        <div className={styles.petBlock}>
            <img src="/pet-illustration.png" alt="Pet" className={styles.petImage} />
        </div>
    );
}