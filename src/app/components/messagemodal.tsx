import React from "react";

const MessageModal = ({message, closable, callback,callbackParam, callbackText, icon}:{message:any, closable:string, callback:any, callbackParam:string, callbackText:string, icon:string}) => {
    //message will be an array to loop through, closable is true/false, callback must be a function that doesn't require params
    const closeMssg = () => {
        document.getElementById("MessageModal")?.classList.add("closed");
    }
    return(
        <div id="MessageModal" className="message__wrapper closed">
            <div className="message">
                {message.map((msg:string,index:number) => (
                    <div className="message__item" key={index}>
                        {icon && (
                            <span className="material-symbols-outlined">{icon}</span>
                        )}
                        {msg}
                    </div>
                ))}
                {callback && (
                    <div className="message__response">
                        <button className="message__button message__button--cancel" onClick={()=> {closeMssg()}}>Cancel</button>
                        <button className="message__button message__button--callback" onClick={()=>{callback(callbackParam)}}>{callbackText}</button>
                    </div>
                )}
            </div>
            {closable && (
                <button className="closer" onClick={()=> {closeMssg()}}>
                    <span className="material-symbols-outlined">cancel</span>
                </button>
            )}
        </div>
    );
};

export default MessageModal;