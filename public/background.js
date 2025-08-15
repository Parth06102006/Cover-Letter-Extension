/*global chrome */
console.log('Background is Working')
const linkedInListViewURL = "https://www.linkedin.com/jobs/collections"
const linkedInDetailView = "https://www.linkedin.com/jobs/view"

function grabJobDescription(className)
{
    const jobsDetailsContainer = document.body.querySelector(`.${className}`);
    const jobDetails = jobsDetailsContainer.textContent;//there is so much white space in it so we need to remove it
    console.log(jobDetails)
    const cleanedJobDetails = jobDetails.replace(/\s\s+/g," ").trim();
    console.log("cleaned job details",cleanedJobDetails)
    return cleanedJobDetails;
}


chrome.tabs.onUpdated.addListener((tabId,changeInfo,tab)=>{
    console.log('Event Listener Triggered')
    if(changeInfo.status === "complete" && tab.active)
    {
        if(
            tab.url?.startsWith(linkedInListViewURL) || 
            tab.url?.startsWith(linkedInDetailView)
        ){
            chrome.scripting
            .executeScript({
                target:{tabId:tabId},
                func:grabJobDescription,
                args:["jobs-box__html-content.jobs-description-content__text--stretch"]
            })
            .then((queryResult)=>{
                chrome.storage.local.set({jobDescription:queryResult[0].result});
            })
        }
    }
})