"use client";
import React, { useState, useEffect } from 'react';
import { db } from '../firebase-config';
import { getDocs, collection, doc, updateDoc, addDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { useStorage } from '../components/helpers';
import {encode, decode} from 'html-entities';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SocialItem from './socialitem';
import SocialForm from './socialform';
import MessageModal from '../components/messagemodal';
import Loading from '../components/loading';
import "./socials.scss";

export default function Socials() {
    //for setting login state
    const {getItem} = useStorage();
    const [loggedin] = useState(getItem('loggedin','local'));
    const [isAdmin] = useState(getItem('isAdmin','local'));
    
    //for accessing the socials firebase
    const [socialList, setSocialList] = useState<any>([]);
    const socialCollectionRef = collection(db, "socials");

    //for the socialform
    const [socialID, setSocialID] = useState<any>();
    const [socialType, setSocialType] = useState<string>('select');
    const [socialName, setSocialName] = useState<string|undefined>();
    const [socialData, setSocialData] = useState<string|undefined>();
    const [socialFooter, setSocialFooter] = useState<boolean>(false);
    const [socialQr, setSocialQr] = useState<boolean>(true);

    //msg var for error displays
    const [mssg, setMssg] = useState<any>({msg:[],closable:true,callback:'',callbackParam:'',callbackTxt:'',icon:''});

    //toggle for showing the loading image
    const [loading, setLoading] = useState<boolean>(false);

    const getSocialList = async () => {
        //read data and add it to list
        await getDocs(query(socialCollectionRef, orderBy("name")))
            .then((QuerySnapshot)=> {
                const newData : any[] = QuerySnapshot.docs
                    .map((doc) => ({...doc.data(), id: doc.id,}));
                setSocialList(newData);
                // console.log(socialList);
            })
            .catch((err)=> {console.error(err)}
        );
    };

    const newSocial = () => {
        console.log(`newSocial()`);
        document.getElementById('socialForm')?.classList.add('social__form--open');
        document.getElementById("newSocial")?.setAttribute("disabled", '');
        //console.table({'socialID':socialID,'type':socialType,'name':socialName,'data':socialData,'footer':socialFooter,'qr':socialQr});
    };

    const cancelSocial = () => {
        console.log(`cancelSocial()`);
        document.getElementById('socialForm')?.classList.remove('social__form--open');
        document.getElementById("newSocial")?.removeAttribute("disabled");
        setSocialID('');
        setSocialType('select');
        setSocialName(undefined);
        setSocialData(undefined);
        setSocialFooter(false);
        setSocialQr(true);
        //console.table({'socialID':socialID,'type':socialType,'name':socialName,'data':socialData,'footer':socialFooter,'qr':socialQr});
    };

    const addSocial = async (socialID='') => {
        setLoading(true);
        console.log(`addSocial(socialObj)`);
        console.table({'socialID':socialID,'type':socialType,'name':socialName,'account':socialData,'footer':socialFooter,'qr':socialQr});
        //reset the mssg var
        setMssg({msg:[],closable:true,callback:'',callbackTxt:'',icon:''});
        
        //take all the data from the form and double check that it's good
        let msg:any = [];
        let type:string = '',
            name:string|undefined = '',
            data:string|undefined = '',
            footer:boolean = socialFooter,
            qr:boolean = socialQr;
        !socialType? msg.push(`Please select a social platform`) : type = encode(socialType);
        !socialName? msg.push(`Please include button label`) : name = encode(socialName);
        !socialData? msg.push(`Please include the social account`) : data = encode(socialData);
        
        if (msg.length>0){
            //display errors
            const mssgObj = {msg,closable:true,callback:'',callbackParam:'',callbackText:'',icon:'warning'}
            messageTrigger(mssgObj);
            console.log(mssgObj);
        } else {
            if (!socialID){
                //no socialID means a new entry to add to the firebase
                console.log("adding new record to firebase");
                await addDoc(socialCollectionRef, {
                    type,
                    name,
                    data,
                    footer,
                    qr,
                }).then(()=>{
                    cancelSocial();
                    getSocialList();
                    setLoading(false);
                }).catch((err)=> {console.error(err)});
            } else {
                //a socialID is present so we should update the existing record
                console.log("updating record in firebase");
                const socialDoc = doc(db, "socials", socialID);
                await updateDoc(socialDoc,{
                    type,
                    name,
                    data,
                    footer,
                    qr,
                }).then(()=>{
                    cancelSocial();
                    getSocialList();
                    setLoading(false);
                }).catch((err)=>{console.error(err)});
            }
        }
    };

    const editSocial = (socialID:string, socialObj={type:'',name:'',data:'',footer:false,qr:true}) => {
        console.log(`editSocial(${socialID})`);
        console.table(socialObj);
        setSocialID(socialID);
        setSocialType(socialObj.type);
        setSocialName(socialObj.name);
        setSocialData(socialObj.data);
        setSocialFooter(socialObj.footer);
        setSocialQr(socialObj.qr);
        newSocial();
    }

    const deleteSocial = (socialID:string, name:string) => {
        console.log(`deleteSocial(${socialID})`);
        //confirm that we really want to remove the event
        //set the eventID to state to be ready
        setSocialID(socialID);
        const msg = [
            `Are you sure you want to delete "${name}"`
        ];
        const mssgObj = {msg,closable:false,callback:removeRecord, callbackParam:socialID,callbackText:'Yes, Delete',icon:'delete'};
        messageTrigger(mssgObj);
    }
    
    const removeRecord = async (socialID:string) => {
        setLoading(true);
        console.log("removeRecord", socialID);
        //do the job to kill the record from firebase
        const socialDoc = doc(db, "socials", socialID);
        deleteDoc(socialDoc).then(()=>{
            document.getElementById("MessageModal")?.classList.add("closed");
            setLoading(false);
            getSocialList();
        });
    }

    const messageTrigger = (mssgObj:any) => {
        console.log(`messageTrigger(mssgObj)`,mssgObj);
        setMssg(mssgObj);
        document.getElementById("MessageModal")?.classList.remove("closed");
        setLoading(false);
    }

    useEffect(()=> {
        console.log(`isAdmin?:${isAdmin}`,`loggedin:${loggedin}`);
        getSocialList();
    },[]);

    return (
        <>
            <Header />
            <main className='main main--socials'>
                <header className="main__header main__header--socials">
                    <a className="backbutton" href='/'>
                        <span className="material-symbols-outlined">line_start_arrow_notch</span>
                        Home
                    </a>
                    <h2 className="main__heading">Social Links</h2>
                    {loggedin && isAdmin && (
                        <button className="admin__add" title='Add a new social link' id="newSocial" onClick={()=>{newSocial()}}>
                            <span className="material-symbols-outlined">add</span>
                        </button>
                    )}
                </header>
                {loggedin && (
                    <SocialForm
                        socialID={socialID}
                        setSocialID={setSocialID}
                        socialData={socialData}
                        setSocialData={setSocialData}
                        socialFooter={socialFooter}
                        setSocialFooter={setSocialFooter}
                        socialName={socialName}
                        setSocialName={setSocialName}
                        socialQr={socialQr}
                        setSocialQr={setSocialQr}
                        socialType={socialType}
                        setSocialType={setSocialType}
                        addSocial={addSocial}
                        cancelSocial={cancelSocial}
                    />
                )}
                <section className="social">
                    {socialList.map((social: { id: React.Key | any; name: string; type: string; data: any; footer:boolean; qr: boolean; })=>(
                        <SocialItem
                            key={social.id}
                            socialID={social.id}
                            name={social.name}
                            type={social.type}
                            data={social.data}
                            footer={social.footer}
                            qr={social.qr}
                            isAdmin={isAdmin}
                            editSocial={editSocial}
                            deleteSocial={deleteSocial}
                        />
                    ))}
                </section>
            </main>
            <Footer />
            <MessageModal
                message={mssg.msg}
                closable={mssg.closable}
                callback={mssg.callback}
                callbackParam={mssg.callbackParam}
                callbackText={mssg.callbackText}
                icon={mssg.icon}
            />
            <Loading loading={loading} />
        </>
    );
};
