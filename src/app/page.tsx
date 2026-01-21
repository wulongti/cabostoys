"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getDocs, collection, query, orderBy } from 'firebase/firestore';
import { db } from './firebase-config';
import DatePicker from 'react-datepicker';
import {nestedSort} from './components/helpers';
import Header from './components/Header';
import UpcomingItem from './components/upcomingitem';
import Footer from './components/Footer';
import Loading from './components/loading';
import "./sass/content.scss";

export default function Home() {
    const [eventList, setEventList] = useState<any>([]);
    const eventCollectionRef = collection(db, "events");
    const [loading, setLoading] = useState<boolean>(false);

    //get just the next 3 events that haven't occurred yet
    const [shortList, setShortList] = useState<any>([]);
    const [dateList, setDateList] = useState<any>([]);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(null);

    const onChange = (dates:any) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
    }

    const getEventList = async () => {
        await getDocs(query(eventCollectionRef, orderBy("date")))
        .then((QuerySnapshot)=>{
            const newData = QuerySnapshot.docs
                .map((doc) => ({...doc.data() as {name:string,date:any}, id:doc.id}));
            setEventList(newData);//compile the shortlist
            let c = 0;
            const sl:any = [];
            const dl:any = [];
            const now = new Date();
            if (newData){
                for (const i in newData) {
                    const event = newData[i];
                    dl.push( { date: event.date.toDate(), holidayName: event.name })
                    if (c < 3) {
                        const d = new Date(event.date.toDate());
                        if (d >= now){
                            sl.push(event);
                            c++;
                        }
                    }
                }
            }
            setDateList(dl);
            setShortList(sl);
        })
        .catch((err)=> {console.error(err)});
    }

    useEffect(()=>{
        getEventList();
    },[]);

    return (
        <>
            <Header />
            <main className='main main--home'>
                <section className="upcoming">
                    <h2 className="upcoming_headline">Upcoming Shows & Events</h2>
                    {shortList.length > 0 ?
                    <>
                        {shortList.map((event: { id: React.Key | null | undefined; name: string; date: any; venue: string; location: any; cost: string; url: string; }) => (
                            <UpcomingItem
                                key={event.id}
                                title = {event.name}
                                date = {event.date}
                                venue = {event.venue}
                                location = {event.location}
                                cost = {event.cost}
                                url = {event.url}
                            />
                        ))}
                        <Link className="upcoming_more" href="/events">See All Events</Link>
                    </>
                    :
                        <div className="upcoming_empty">
                            <h3 className="upcoming_empty-title">No new shows have been booked for the moment but check back soon!</h3>
                        </div>
                    }
                    
                </section>
                <section className="calendar">
                    <DatePicker
                        selected={startDate}
                        onChange={onChange}
                        startDate={startDate}
                        endDate={endDate}
                        holidays={dateList}
                        renderCustomHeader={({
                            monthDate,
                            decreaseMonth,
                            increaseMonth,
                        }) => (
                            <div className='calendar__header'>
                                <button  aria-label="Previous Month" 
                                    className={"react-datepicker__navigation react-datepicker__navigation--previous"
                                    }
                                    onClick={decreaseMonth}
                                >
                                    <span className={"react-datepicker__navigation-icon react-datepicker__navigation-icon--previous material-symbols-outlined"}>
                                        line_start_arrow_notch
                                    </span>
                                </button>
                                <span className="react-datepicker__current-month">
                                    {monthDate.toLocaleString("en-US", {
                                    month: "long",
                                    year: "numeric",
                                    })}
                                </span>
                                <button aria-label="Next Month"
                                    className={"react-datepicker__navigation react-datepicker__navigation--next material-symbols-outlined" }
                                    onClick={increaseMonth}
                                >
                                    <span className={"react-datepicker__navigation-icon react-datepicker__navigation-icon--next" }>
                                        line_end_arrow_notch
                                    </span>
                                </button>
                            </div>
                        )}
                        selectsRange
                        inline
                    />
                </section>
            </main>
            <Footer />
            <Loading loading={loading} />
        </>
    );
}
