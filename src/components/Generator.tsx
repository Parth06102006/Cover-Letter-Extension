import {VscGear} from "react-icons/vsc"
import { Link } from 'react-router-dom'
import { loadData } from "../helper/localStorage"
import { useContext, useState } from "react"
import { ResumeContext } from "../context/contextResume"
import { OpenAiKeyContext } from "../context/contextOpenAIKey"
import { useEffect } from "react"
import {postChatGPTMessage} from '../helper/chatGPTUtils'

const Generator = () => {
    const resumeContext = useContext(ResumeContext);
    if (!resumeContext) {
        throw new Error("Resume must be used within a ResumeProvider");
    }
  const openAiKeyContext = useContext(OpenAiKeyContext);
    if (!openAiKeyContext) {
    throw new Error("OpenAiKey must be used within a OpenAiKeyProvider");
    }
    const {resume,setResume} = resumeContext;
    const {openAiKey,setOpenAiKey} = openAiKeyContext;
    const [jobDescription,setJobDescription] = useState<string | null>('');
    const [coverLetter,setCoverLetter] = useState<string | null>('');

    useEffect(()=>{
        const fetchLocalData = async()=>{
            const fetchedResume = await loadData('resume');
            const fetchedOpenAIKey = await loadData('openAiKey');
            setResume(fetchedResume as string)
            setOpenAiKey(fetchedOpenAIKey as string);
        }
        fetchLocalData()
    },[])

    useEffect(()=>{
        const fetchJobDescription = async ()=>{
            const fetchedJob = await loadData('jobDescription');
            setJobDescription(fetchedJob);
        };
        fetchJobDescription();
    },[])

    const generateCoverLetter = async()=>{
        try {
            const message = `Generate a cover letter based on the followinf resume and the job description:\n\nRESUME${resume}\n\nJob Description:\n${jobDescription}`;
            const chatGPTResponse = await postChatGPTMessage(message,openAiKey as string);
            setCoverLetter(chatGPTResponse)
        } catch (error) {
            console.error(error)
        }
    }

  return (
    <div className='flex flex-col min-w-[800px] max-h-[400px] p-[10px] mb-2'>
        <div className="flex justify-between mx-5 my-3 items-center">
            <button className='bg-white text-blue-500 border-2 border-solid text-lg font-medium hover:bg-blue-500 hover:text-white px-3 py-2 rounded transition-all' onClick={()=>generateCoverLetter()}>Generate</button>
            <h2 className='text-2xl font-bold'>Linkedln Cover Letter Generator</h2>
            <button className='text-lg border p-2 rounded-3xl'>
                <Link to="/profile">{<VscGear/>}</Link>
            </button>
        </div>
        <div className='flex mx-5'>
            <textarea 
                rows={10}
                className='w-full p-3 shadow-2xs'
                placeholder='Generated Cover Letter'
                value={coverLetter as string}
            />
        </div>
    </div>
  )
}

export default Generator