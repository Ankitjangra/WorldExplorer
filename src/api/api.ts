// src/api/api.ts
// --------------------------------------------------
// Centralized API module for fetching country data
// Includes:
//  - TypeScript interfaces
//  - LocalStorage caching with TTL
//  - Fetch wrappers
// --------------------------------------------------

export interface Country {
    id: number;
    name: string;
    capital: string;
    population: number;
    region: string;
    flag: string;
    topLevelDomain: string[]
}
  
  const API_URL =
    "https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json";
  
  // Cache key & TTL (6 hours)
  const CACHE_KEY = "countries-cache";
  const CACHE_TTL = 6 * 60 * 60 * 1000;
  
  /**
   * Local Storage Cache Handler
   */
  const cache = {
    load<T>(key: string): T | null {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return null;
  
        const parsed = JSON.parse(raw);
        if (Date.now() > parsed.expiry) {
          localStorage.removeItem(key);
          return null;
        }
  
        return parsed.data as T;
      } catch {
        return null;
      }
    },
  
    save<T>(key: string, data: T) {
      localStorage.setItem(
        key,
        JSON.stringify({
          data,
          expiry: Date.now() + CACHE_TTL,
        })
      );
    },
  };
  
  /**
   * Fetch Countries (with caching)
   */
export const fetchCountries = async (): Promise<Country[]> => {
    // 1. Try cache
    const cached = cache.load<Country[]>(CACHE_KEY);
    if (cached) return cached;
  
    // 2. Fetch from API
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch countries");
  
      const data = await res.json();
  
      // Shape data → map only necessary fields
      const shaped: Country[] = data.map((c: any, idx: number) => ({
        id: c.id ?? idx,
        name: c.name,
        population: c.population,
        region: c.region,
        capital: c.capital,
        flag: c.flag,
      }));
  
      // 3. Save to cache
      cache.save(CACHE_KEY, shaped);
  
      return shaped;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
};
  
  /**
   * Fetch Single Country by Name
   */
export const getCountryByName = async (
    name: string
  ): Promise<Country | null> => {
    const countries = await fetchCountries();
    return countries.find((c) => c.name.toLowerCase() === name.toLowerCase()) ?? null;
};  