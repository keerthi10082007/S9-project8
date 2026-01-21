// Utility function to format numbers in Indian numbering system
export const formatIndianNumbers = (num) => {
    if (!num || num === 0) return "0";
    
    const crore = 10000000;
    const lakh = 100000;
    const thousand = 1000;
    
    if (num >= crore) {
        const crores = (num / crore).toFixed(2);
        return `${crores} crores`;
    } else if (num >= lakh) {
        const lakhs = (num / lakh).toFixed(2);
        return `${lakhs} lakhs`;
    } else if (num >= thousand) {
        const thousands = (num / thousand).toFixed(2);
        return `${thousands}K`;
    } else {
        return num.toLocaleString();
    }
};

// Utility function to format area in square kilometers
export const formatArea = (areaKm) => {
    if (!areaKm) return "N/A";
    
    if (areaKm >= 1000000) {
        return `${(areaKm / 1000000).toFixed(2)} million km²`;
    } else if (areaKm >= 100000) {
        return `${(areaKm / 100000).toFixed(2)} lakh km²`;
    } else {
        return `${areaKm.toFixed(2)} km²`;
    }
};
