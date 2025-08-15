/*global chrome*/

export const saveData = (key:string,data:string)=>{
    if(isChromeExtension())
    {
        try {
            //@ts-ignore
            return chrome.storage.local.set({[key]:data});//it returns a promise
        } catch (error) {
            console.error('Error Saving to local storage')
            console.error(error);
        }
    }
    else
    {
        return Promise.resolve(localStorage.setItem(key,JSON.stringify(data)))
    }
}

export const loadData = (key:string)=>
{
    if(isChromeExtension())
    {
        try {
            //@ts-ignore
            return chrome.storage.local.get(key).then((data:string)=>data[key]);
        } catch (error) {
                console.error('Error loading from local state');
                console.error(error)
        }
    }
    else 
    {
        //@ts-ignore
        return Promise.resolve(JSON.parse(localStorage.getItem(key)));
    }
}

const isChromeExtension = ()=>{
    //@ts-ignore
    return typeof chrome !== "undefined" && !!chrome?.storage;
}