import React from 'react';
import {decode} from 'html-entities';
const states = require('../events/states.json');

const EventForm = ({eventID, name, date, venue, location, cost, url, cancelEdit, addEvent, setEventDate, setEventName, setEventVenue, setEventAddr, setEventCity, setEventState, setEventZip, setEventUrl, setEventCost}:{eventID:any, name:string | undefined, date:any, venue:string | undefined, location:any, cost:string | undefined, url:string | undefined, cancelEdit:any, addEvent:any, setEventDate:any, setEventName:any, setEventVenue:any, setEventAddr:any, setEventCity:any, setEventState:any, setEventZip:any, setEventUrl:any, setEventCost:any}) => {

    return (
    <form className="eventlist__edit closed" id={`eventForm-${eventID}`} onSubmit={(event) => {event.preventDefault()}}>
        <input type="hidden" name="eventID" id='eventID' value={eventID} />
        <div className="eventlist__edit_row eventlist__edit_row--date">
            <span className="material-symbols-outlined">event_upcoming</span>
            <label htmlFor="eventDate" className='required'>Event Date:</label>
            <input type="datetime-local" name="eventDate" id="eventDate" defaultValue={date} onChange={e => setEventDate(e.target.value)} required />
            <div className="eventlist__edit_note">Click checkmark to finish or trashcan to cancel</div>
        </div>
        <div className="eventlist__edit_row eventlist__edit_row--name">
            <label htmlFor="eventName" className='required'>Event Name:</label>
            <input type="text" name="eventName" id="eventName" placeholder='Event Name' defaultValue={decode(name)} onChange={e => setEventName(e.target.value)} required />
        </div>
        <div className="eventlist__edit_row eventlist__edit_row--venue">
            <span className="material-symbols-outlined">map</span>
            <label htmlFor="eventVenue" className='required'>Venue:</label>
            <input type="text" name="eventVenue" id="eventVenue" placeholder='Venue Name' defaultValue={decode(venue)} onChange={e => setEventVenue(e.target.value)} required />
            <label htmlFor="eventAddr" className='required'>Address:</label>
            <input type="text" name="eventAddr" id="eventAddr" placeholder='Venue Address' defaultValue={decode(location.address)} onChange={e => setEventAddr(e.target.value)} required />
            <input type="text" name="eventCity" id="eventCity" placeholder='Venue City' defaultValue={decode(location.city)} onChange={e => setEventCity(e.target.value)} required />
            <select name="eventState" id="eventState" defaultValue={location.state} onChange={e => setEventState(e.target.value)}>
                <option value="">State</option>
            {Object.keys(states).map((state:string, i:number) => {
                return(
                    <option key={i} value={state}>{states[state]}</option>
                )
            })}
            </select>
            <input type="text" name="eventZip" id="eventZip" placeholder='Zip Code' defaultValue={location.zip} onChange={e => setEventZip(e.target.value)} required />
        </div>
        <div className="eventlist__edit_row eventlist__edit_row--url">
            <span className="material-symbols-outlined">captive_portal</span>
            <label htmlFor="eventUrl">Event Website:</label>
            <input type="text" name="eventUrl" id="eventUrl" placeholder='https://website.url' defaultValue={decode(url)} onChange={e => setEventUrl(e.target.value)} />
        </div>
        <div className="eventlist__edit_row eventlist__edit_row--cost">
            <span className="material-symbols-outlined">wallet</span>
            <label htmlFor="eventCost">Event Admission:</label>
            <input type="text" name="eventCost" id="eventCost" placeholder='Event Admission Cost' defaultValue={decode(cost)} onChange={e => setEventCost(e.target.value)} />
            <div className="eventlist__edit_note"><strong>*Required input</strong></div>
        </div>
        <div className="eventlist__edit_controls">
            <button className="eventlist__edit_controls-check" title='Finish editing event' onClick={()=>{addEvent(eventID)}}>
                <span className="material-symbols-outlined">done_outline</span>
            </button>
            <button className="eventlist__edit_controls-check" title='Copy to new event' disabled>
                <span className="material-symbols-outlined">content_copy</span>
            </button>
            <button className="eventlist__edit_controls-check" title='Cancel Changes' onClick={(event)=>{cancelEdit(event)}}>
                <span className="material-symbols-outlined">delete</span>
            </button>
        </div>
    </form>
    );
};

export default EventForm;