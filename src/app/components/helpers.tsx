export const nestedSort = (prop1: string | number, prop2: string | number, direction = 'asc') => (e1: { [x: string]: any; }, e2: { [x: string]: any; }) => {
    const a = prop2 ? e1[prop1][prop2] : e1[prop1],
        b = prop2 ? e2[prop1][prop2] : e2[prop1],
        sortOrder = direction === "asc" ? 1 : -1
    return (a < b) ? -sortOrder : (a > b) ? sortOrder : 0;
}

export const sanitize = (string:string) => {
    const map:any = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        "/": '&#x2F;',
    };
    const reg = /[&<>"'/]/ig;
    return string.replace(reg, (match:any)=>(map[match]));
}

export const isValidUrl = (string:string) => {
    try {
        new URL(string);
        return true;
    } catch (err) {
        return false;
    }
}

//local storage access functions
type StorageType = 'session' | 'local';
type UseStorageReturnValue = {
    getItem: (key:string, type?: StorageType) => string;
    setItem: (key:string, value:string, type?: StorageType) => boolean;
    removeItem: (key:string, type?:StorageType) => void;
};

export const useStorage = () => {
    const storageType = (type?: StorageType): 'localStorage' | 'sessionStorage' => `${type ?? 'session'}Storage`;
    const isBrowser: boolean = (():boolean => typeof window !== 'undefined')();
    const getItem = (key:string, type?: StorageType): string => {
        return isBrowser ? window[storageType(type)][key] : '';
    };
    const setItem = (key:string, value:string, type?: StorageType): boolean => {
        if (isBrowser) {
            window[storageType(type)].setItem(key,value);
            return true;
        }
        return false;
    };
    const removeItem = (key:string, type?: StorageType): void => {
        window[storageType(type)].removeItem(key);
    };
    return {
        getItem,
        setItem,
        removeItem,
    };
};
