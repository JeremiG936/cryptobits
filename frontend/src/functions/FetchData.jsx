export async function fetchData() {
    try {
        const response = await fetch("https://api.coinstats.app/v1/coins/bitcoin", {
            headers: {
                 "X-API-KEY": "df95a444ccc85ee709c5d9cf1aad9d0fa7329ba8b5c0"
                } 
            }
        );
        if (!response.ok) {
            throw new Error ("Could not fetch data")
        }
        const data = await response.json();
        console.log(data)
    } 
    catch (error) {
        console.log(error)    
    }
}