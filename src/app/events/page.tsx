"use client";
import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase-config';
import { getDocs, collection, Timestamp, addDoc, doc, deleteDoc, updateDoc, query, orderBy } from 'firebase/firestore';
import {useStorage, isValidUrl} from '../components/helpers';
import {encode, decode} from 'html-entities';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventListItem from '../components/eventlistitem';
import EventForm from '../components/eventform';
import MessageModal from '../components/messagemodal';
import Loading from '../components/loading';
import "./events.scss";

export default function Events() {
    //for setting login state
    const [loggedin, setLogin] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const {getItem} = useStorage();
    //for updating the eventlist
    const [eventList, setEventList] = useState<any>([]);
    const eventCollectionRef = collection(db, "events");
    //for event form values
    const [eventDate, setEventDate] = useState<any>(new Date().toISOString().substring(0,16));
    const [eventName, setEventName] = useState<string | undefined>('');
    const [eventVenue, setEventVenue] = useState<string | undefined>('');
    const [eventAddr, setEventAddr] = useState<string>('');
    const [eventCity, setEventCity] = useState<string>('');
    const [eventState, setEventState] = useState<string>('');
    const [eventZip, setEventZip] = useState<string>('');
    const [eventUrl, setEventUrl] = useState<string>('');
    const [eventCost, setEventCost] = useState<string | undefined>('');
    const [eventID, setEventID] = useState<string>('');
    //msg var for error displays
    const [mssg, setMssg] = useState<any>({msg:[],closable:true,callback:'',callbackParam:'',callbackTxt:'',icon:''});
    //toggle for showing the loading image
    const [loading, setLoading] = useState<boolean>(false);

    const getEventList = async () => {
        //read data and add it to list
        await getDocs(query(eventCollectionRef, orderBy("date")))
            .then((QuerySnapshot)=> {
                const newData : any[] = QuerySnapshot.docs
                    .map((doc) => ({...doc.data(), id: doc.id,}));
                setEventList(newData);
                // console.log(socialList);
            })
            .catch((err)=> {console.error(err)}
        );
    };

    const toggleOld = () => {
        document.getElementById("eventsSection")?.classList.toggle("hiddenOlds");
    }

    const newEvent = (eventID = '', eventdata = {date:new Date().toISOString().substring(0,16), name:'', venue:'', address:'', city:'', state:'', zip:'', url:'', cost:''}) => {
        console.log("newEvent()",eventID,eventdata);
        document.getElementById("newEvent")?.setAttribute("disabled", '');
        if (eventdata){
            setEventDate(eventdata.date);
            setEventName(decode(eventdata.name));
            setEventVenue(decode(eventdata.venue));
            setEventAddr(decode(eventdata.address));
            setEventCity(decode(eventdata.city));
            setEventState(eventdata.state);
            setEventZip(eventdata.zip);
            setEventUrl(eventdata.url);
            setEventCost(decode(eventdata.cost));
        }
        if (eventID) {
            setEventID(eventID);
            document.getElementById(`eventForm-${eventID}`)?.classList.remove("closed");
        } else {
            document.getElementById("eventForm-")?.classList.remove("closed");
        }
    }

    const editEvent = (eventID = '', eventdata = {date:new Date().toISOString().substring(0,16), name:'', venue:'', address:'', city:'', state:'', zip:'', url:'', cost:''}) => {
        console.log("editEvent()",eventID,eventdata);
        document.getElementById(eventID)?.classList.add("closed");
        [].forEach.call(document.getElementsByClassName("eventlist__item"), (e:any) => {e.classList.add("locked")});
        newEvent(eventID, eventdata);
    }

    const cancelEdit = (event:any) => {
        console.log("cancelEdit()");
        event?.preventDefault();
        setEventDate(new Date().toISOString().substring(0,16));
        setEventName('');
        setEventVenue('');
        setEventAddr('');
        setEventCity('');
        setEventState('');
        setEventZip('');
        setEventUrl('');
        setEventCost('');
        console.log('flushed state vars',eventDate,eventName,eventVenue,eventAddr,eventCity,eventState,eventZip,eventUrl,eventCost);
        document.getElementById("newEvent")?.removeAttribute("disabled");
        [].forEach.call(document.getElementsByClassName("eventlist__item"), (e:any) => {e.classList.remove("closed", "locked")});
        [].forEach.call(document.getElementsByClassName("eventlist__edit"), (e:any) => {e.classList.add("closed")});
    }

    const addEvent = async (eventID:string) => {
        setLoading(true);
        console.log("addEvent()",event,eventID);
        //reset the mssg var
        setMssg({msg:[],closable:true,callback:'',callbackTxt:'',icon:''});

        //take all the data from the form and double check that it's good
        let msg:any = [];
        let date:any,
            name:string = '',
            venue:string = '',
            location:any={address:'',city:'',state:'',zip:''},
            cost:string | undefined='',
            url:string | undefined='';
        !eventDate? msg.push(`Please include a valid date`) : date = Timestamp.fromDate(new Date(eventDate));
        !eventName? msg.push(`Please include an Event Name`) : name = encode(eventName);
        !eventVenue? msg.push(`Please include a Venue Name`) : venue = encode(eventVenue);
        !eventAddr? msg.push(`Please include a Venue Address`) : location.address = encode(eventAddr);
        !eventCity? msg.push(`Please include a Venue City`) : location.city = encode(eventCity);
        !eventState? msg.push(`Please include a Venue State`) : location.state = encode(eventState);
        !eventZip? msg.push(`Please include a Venue Zip Code`) : location.zip = encode(eventZip);
        !eventCost? cost = `Free` : cost = encode(eventCost);
        eventUrl && !isValidUrl(encodeURI(eventUrl))? msg.push(`Please include a valid URL`) : url = encodeURI(eventUrl);

        if (msg.length>0){
            //display errors
            const mssgObj = {msg,closable:true,callback:'',callbackParam:'',callbackText:'',icon:'warning'}
            messageTrigger(mssgObj);
            console.log(mssgObj);
        } else {
            if (!eventID){
                //no eventID means a new entry to add to the firebase
                console.log("adding new record to firebase");
                await addDoc(eventCollectionRef, {
                    date,
                    name,
                    venue,
                    location,
                    cost,
                    url,
                }).then(()=>{
                    cancelEdit(undefined);
                    getEventList();
                    setLoading(false);
                }).catch((err)=> {console.error(err)});
            } else {
                //an eventID is present so we should update the existing record
                console.log("updating record in firebase");
                const eventDoc = doc(db, "events", eventID);
                await updateDoc(eventDoc,{
                    date,
                    name,
                    venue,
                    location,
                    cost,
                    url,
                }).then(()=>{
                    cancelEdit(undefined);
                    getEventList();
                    setLoading(false);
                }).catch((err)=>{console.error(err)});
            }
        }
    }

    const deleteEvent = (eventID:string, name:string) => {
        console.log("deleteEvent()", eventID);
        //confirm that we really want to remove the event
        //set the eventID to state to be ready
        setEventID(eventID);
        const msg = [
            `Are you sure you want to delete "${name}"`
        ];
        const mssgObj = {msg,closable:false,callback:removeRecord, callbackParam:eventID,callbackText:'Yes, Delete',icon:'delete'};
        messageTrigger(mssgObj);
    }

    const removeRecord = async (eventID:string) => {
        setLoading(true);
        console.log("removeRecord", eventID);
        //do the job to kill the record from firebase
        const eventDoc = doc(db, "events", eventID);
        deleteDoc(eventDoc).then(()=>{
            document.getElementById("MessageModal")?.classList.add("closed");
            document.getElementById(eventID)?.classList.add("closed");
            setLoading(false);
        });
    }

    const messageTrigger = (mssgObj:any) => {
        console.log("messageTrigger()",mssgObj);
        setMssg(mssgObj);
        document.getElementById("MessageModal")?.classList.remove("closed");
    }

    useEffect(()=> {
        auth.currentUser && setLogin(true);
        getItem('isAdmin','local')==='true' && setIsAdmin(true);
        console.log(`isAdmin?:${isAdmin}`,auth.currentUser);
        getEventList();
    },[]);

    return (
        <>
            <Header />
            <main className='main main--events'>
                <header className="main__header main__header--events">
                    <a className="backbutton" href='/'>
                        <span className="material-symbols-outlined">line_start_arrow_notch</span>
                        Home
                    </a>
                    <h2 className="main__heading">Events</h2>
                    {loggedin && isAdmin && (
                        <button className="admin__add" title='Add a new event' id="newEvent" onClick={()=>{newEvent()}}>
                            <span className="material-symbols-outlined">add</span>
                        </button>
                    )}
                </header>
                <section className="main__section main__section--events" id="eventsSection">
                    {loggedin && isAdmin && (
                        <EventForm
                            eventID={''}
                            name = {eventName}
                            date = {new Date().toISOString().substring(0,16)}
                            venue = {eventVenue}
                            location = {{address:eventAddr,city:eventCity,state:eventState,zip:eventZip}}
                            cost = {eventCost}
                            url = {eventUrl}
                            cancelEdit = {cancelEdit}
                            addEvent = {addEvent}
                            setEventDate = {setEventDate}
                            setEventName = {setEventName}
                            setEventVenue = {setEventVenue}
                            setEventAddr = {setEventAddr}
                            setEventCity = {setEventCity}
                            setEventState = {setEventState}
                            setEventZip = {setEventZip}
                            setEventUrl = {setEventUrl}
                            setEventCost = {setEventCost}
                        />
                    )}
                    <button className="eventlist__toggle" onClick={()=>{toggleOld()}}>
                        <span className="material-symbols-outlined unchecked">check_box_outline_blank</span>
                        <span className="material-symbols-outlined checked">select_check_box</span>
                        Hide past events
                    </button>
                    <ul className="eventlist">
                        {eventList.map((event: { id: React.Key | null | undefined; name: string; date: any; venue: string; location: any; cost: string; url: string; }) => (
                            <li key={event.id}>
                                <EventListItem
                                    key={event.id}
                                    eventID={event.id}
                                    name = {event.name}
                                    date = {event.date}
                                    venue = {event.venue}
                                    location = {event.location}
                                    cost = {event.cost}
                                    url = {event.url}
                                    newEvent = {newEvent}
                                    editEvent = {editEvent}
                                    cancelEdit = {cancelEdit}
                                    addEvent = {addEvent}
                                    setEventDate = {setEventDate}
                                    setEventName = {setEventName}
                                    setEventVenue = {setEventVenue}
                                    setEventAddr = {setEventAddr}
                                    setEventCity = {setEventCity}
                                    setEventState = {setEventState}
                                    setEventZip = {setEventZip}
                                    setEventUrl = {setEventUrl}
                                    setEventCost = {setEventCost}
                                    deleteEvent = {deleteEvent}
                                />
                            </li>
                        ))}
                    </ul>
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
}
