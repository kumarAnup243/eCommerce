import { useState, useEffect } from "react";

const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
            try {
                const rawValue = localStorage.getItem(key);
                return rawValue === null ? initialValue : JSON.parse(rawValue);
            } catch (error) {
                return initialValue;
            }
        }
    )


    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value])

    return [value, setValue];
}

export default useLocalStorage;