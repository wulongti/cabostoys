import React from "react";
import Link from "next/link";
import {decode} from 'html-entities';

const UpcomingItem = ({title, date, venue, location, cost, url}:{title:string, date:any, venue:string, location:any, cost:string, url:string}) => {
    //set the date objects
    const d = new Date(date.toDate());
    const month = d.toLocaleDateString('en-us', {month:"short"});
    const day = d.toLocaleDateString('en-us', {day:"numeric"});
    const time = d.toLocaleTimeString('en-us', {hour: "2-digit", minute: "2-digit", hour12: true});
    //set the location
    const venueloc = `${venue}, ${location.city} ${location.state}`;

    return(
    <div className="upcoming_item">
        <h3 className="upcoming_item-title">{decode(title)}</h3>
        <div className="upcoming_item-date">
            <span className="upcoming_item-date-month">{month}</span>
            <span className="upcoming_item-date-day">{day}</span>
            <span className="upcoming_item-date-time">{time}</span>
        </div>
        <div className="upcoming_item-location">{decode(venueloc)}</div>
        <div className="upcoming_item-cost">Admission: {decode(cost)}</div>
        {url && (
            <Link href={url} className="upcoming_item-link" target="_blank">
                <span className="material-symbols-outlined">captive_portal</span>
            </Link>
        )}
    </div>
)}

export default UpcomingItem;