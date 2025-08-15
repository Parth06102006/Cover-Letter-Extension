import { useState, createContext, type ReactNode, type Dispatch, type SetStateAction } from "react";

interface ResumeContextType {
  resume: string | null;
  setResume: Dispatch<SetStateAction<string | null>>;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

function ResumeContextProvider({children}:{children:ReactNode})
{
    const [resume,setResume] = useState<string | null>("");

    return (
        <ResumeContext.Provider value={{resume,setResume}}>
            {children}
        </ResumeContext.Provider>
    );
}
export {ResumeContext,ResumeContextProvider}