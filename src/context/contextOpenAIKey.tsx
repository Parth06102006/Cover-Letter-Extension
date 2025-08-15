import { useState, createContext, type ReactNode, type Dispatch, type SetStateAction } from "react";

interface OpenAiKeyContextType {
  openAiKey: string | null;
  setOpenAiKey: Dispatch<SetStateAction<string | null>>;
}

const OpenAiKeyContext = createContext<OpenAiKeyContextType | undefined>(undefined);

function OpenAiKeyContextProvider({children}:{children:ReactNode})
{
    const [openAiKey,setOpenAiKey] = useState<string | null>("");

    return (
        <OpenAiKeyContext.Provider value={{openAiKey,setOpenAiKey}}>
            {children}
        </OpenAiKeyContext.Provider>
    );
}
export {OpenAiKeyContext,OpenAiKeyContextProvider}