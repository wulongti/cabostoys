import React, { useState, useEffect } from 'react';
import Link from "next/link";
import { auth } from '../firebase-config';
import {decode} from 'html-entities';
import { useStorage } from './helpers';
import EventForm from './eventform';

const EventListItem = ({eventID, name, date, venue, location, cost, url, newEvent, editEvent, cancelEdit, addEvent, setEventDate, setEventName, setEventVenue, setEventAddr, setEventCity, setEventState, setEventZip, setEventUrl, setEventCost, deleteEvent}:{eventID:any, name:string, date:any, venue:string, location:any, cost:string, url:string, newEvent:any, editEvent:any, cancelEdit:any, addEvent:any, setEventDate:any, setEventName:any, setEventVenue:any, setEventAddr:any, setEventCity:any, setEventState:any, setEventZip:any, setEventUrl:any, setEventCost:any, deleteEvent:any}) => {
    const [loggedin, setLogin] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const {getItem} = useStorage();
    //set the date objects
    const now = new Date();
    const d = new Date(date.toDate());
    const longDate = d.toLocaleDateString('en-us', {  weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',});
    const time = d.toLocaleTimeString('en-us', {hour: "2-digit", minute: "2-digit", hour12: true});
    //set the location
    const venueloc = `${venue}, ${location.city} ${location.state}`;
    const venueaddr = `${venue},${location.address} ${location.city},${location.state} ${location.zip}`;
    const maplink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(decode(venueaddr))}`;
    //putting together an event object if needed
    const eventObj = {date:d.toISOString().substring(0,16),name,venue,address:location.address,city:location.city,state:location.state,zip:location.zip,cost,url}

    useEffect(()=> {
        auth.currentUser && setLogin(true);
        getItem('isAdmin','local')==='true' && setIsAdmin(true);
        console.log(`isAdmin?:${isAdmin}`,auth.currentUser);
    },[]);

    return (
        <>
        <article className={`eventlist__item ${now > d? 'eventlist__item--old':''}`} id={eventID}>
            <div className="eventlist__date">{`${longDate} ${time}`}</div>
            <div className="eventlist__name">{decode(name)}</div>
            <div className="eventlist__venue">
                <span className={"eventlist__icon material-symbols-outlined"}>map</span>
                <div className="eventlist__venue_full">
                    <div className="eventlist__venue-name">{decode(venue)}</div>
                    <div className="eventlist__venue-addr">{decode(location.address)}</div>
                    <div className="eventlist__venue-city">{decode(`${location.city}, ${location.state} ${location.zip}`)}</div>
                    <Link className="eventlist__venue_link" href={maplink} target='_blank'>Get Directions on Google Maps</Link>
                </div>
                <Link className="eventlist__venue_short eventlist__venue_link" href={maplink} target='_blank'>{decode(venueloc)}</Link>
            </div>
            <div className="eventlist__cost">
                <span className={"eventlist__icon material-symbols-outlined"}>wallet</span>
                Admission: {cost}
            </div>
            {url && (
                <div className="eventlist__url">
                    <span className={"eventlist__icon material-symbols-outlined"}>captive_portal</span>
                    <Link className="eventlist__url_link" href={url}>{url}</Link>
                </div>
            )}
            {loggedin && isAdmin && (
                <div className="eventlist__edit_controls">
                    <button className="eventlist__edit_controls-check" title='Edit event' onClick={()=>{editEvent(eventID, eventObj)}}>
                        <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="eventlist__edit_controls-check" title='Copy to new event' onClick={()=>{newEvent('', eventObj)}}>
                        <span className="material-symbols-outlined">content_copy</span>
                    </button>
                    <button className="eventlist__edit_controls-check" title='Delete Event' onClick={()=>{deleteEvent(eventID,name)}}>
                        <span className="material-symbols-outlined">delete</span>
                    </button>
                </div>
            )}
        </article>
        {loggedin && (
            <EventForm
                key={eventID}
                eventID={eventID}
                name = {name}
                date = {d.toISOString().substring(0,16)}
                venue = {venue}
                location = {location}
                cost = {cost}
                url = {url}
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
        </>
    )
}

export default EventListItem;