import { useState } from "react";
import styles from "./SearchField.module.css";

export default function SearchField({ onSearch, placeholder = "Search...", initialValue = "" }) {
    const [keyword, setKeyword] = useState(initialValue);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(keyword);
    };
    const handleClear = () => {
        setKeyword('');
        onSearch('');
    };
    return(
        <form onSubmit={handleSubmit} className={styles.search_field}>
            <input
                type="text"
                placeholder={placeholder}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className={styles.input}
            />
            <button type="submit" className={styles.button}>
                Search
            </button>
            {keyword && (
                <button type="button" onClick={handleClear} className={styles.clearButton}>
                    Clear
                </button>
            )}
        </form>
    )
}