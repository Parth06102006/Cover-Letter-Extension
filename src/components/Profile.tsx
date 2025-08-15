import { useContext } from "react";
import { IoIosArrowRoundBack } from "react-icons/io"; 
import { Link } from 'react-router-dom';
import toast, {Toaster} from 'react-hot-toast'
import { saveData } from "../helper/localStorage";
import { ResumeContext } from "../context/contextResume";
import { OpenAiKeyContext } from "../context/contextOpenAIKey";

const Profile = () => {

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
    function handleSubmit(e:React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const updatedResume = formData.get('resume') 
        if(updatedResume == null) setResume('No Resume Found')
        const updatedOpenAIKey = formData.get('openAIKey');
        setResume(updatedResume as string);
        setOpenAiKey(updatedOpenAIKey as string);
        saveData('resume',updatedResume as string);
        saveData('openAiKey',updatedOpenAIKey as string);
        toast('Saved Successfully')
    }
  return (
    <div className='flex flex-col mx-5 min-w-md max-h-[400px] p-[10px]'>
        <div className='flex justify-between my-3 items-center'>
            <h2 className="text-2xl font-bold">Profile</h2>
            <button className='text-2xl border p-1 rounded-2xl hover:bg-gray-400/70'>
                <Link to='/'><IoIosArrowRoundBack/></Link>
            </button>
        </div>
        <form onSubmit={(e)=>handleSubmit(e)} className='flex flex-col'>
            <div className='mb-6 flex flex-col'>
                <label className='font-medium' htmlFor='openAIKey'>Your OpenAPI Key</label>
                <input id='openAIKey' name='openAIKey' type="text" placeholder="sk...12" className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg' required defaultValue={openAiKey as string}/>
            </div>
            <div className='mb-6 flex flex-col'>
                <label className='mb-2 text-sm font-medium text-gray-900 ' htmlFor='resume'>Your Resume</label>
                <textarea id='resume' name='resume'placeholder="Paste your Resume here" rows={8} className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg' required defaultValue={resume as string}/>
            </div>
            <div className='mb-6 self-center'>
                <button type='submit' className='border-2 border-solid border-blue-500 text-blue-500 text-lg rounded-lg px-3 py-1 hover:text-white hover:bg-blue-500 transition-all'>Save</button>
            </div>
        </form>
        <Toaster/>
    </div>
  )
}

export default Profile