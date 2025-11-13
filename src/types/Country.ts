export interface Country {
    id: number;
    name: string;
    flag: string;
    population: number;
    region: string;
    capital: string;
    nativeName?: string;
    subregion?: string;
    topLevelDomain?: string[];
}  