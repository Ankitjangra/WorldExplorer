export function useLocalStorage<T>(key: string, defaultValue: T) {
    const stored = localStorage.getItem(key);
  
    const value = stored ? (JSON.parse(stored) as T) : defaultValue;
  
    const setValue = (v: T) => {
      localStorage.setItem(key, JSON.stringify(v));
    };
  
    return [value, setValue] as const;
}  